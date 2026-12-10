(function() {
    'use strict';

    if (typeof filecheck_params === 'undefined') return;

    // Short-polling helper to wait for the async CDN library to attach window.Filecheck
    function whenReady() {
        return new Promise(function(resolve, reject) {
            var started = Date.now();
            (function tick() {
                if (window.Filecheck && window.Filecheck.mount) return resolve();
                if (Date.now() - started > 10000) return reject(new Error('Filecheck failed to load after 10s'));
                setTimeout(tick, 50);
            })();
        });
    }

    var STORAGE_KEY_PREFIX = 'fc_job_';

    // The saved job remembers the workflow it was started with. A job only
    // resumes under that same workflow: the Element ignores workflowId when
    // given a jobId, so resuming a job from another workflow (Tri-Fold job,
    // Gate Fold page) would add the new file to the old job.
    function getStoredJobId(productId, workflowId) {
        try {
            var raw = localStorage.getItem(STORAGE_KEY_PREFIX + productId);
            if (!raw) return null;
            var saved = null;
            try { saved = JSON.parse(raw); } catch (e) { /* pre-1.0.8 bare job id */ }
            if (saved && saved.jobId && saved.workflowId === workflowId) return saved.jobId;
            // Another workflow's job, or a pre-1.0.8 entry whose workflow is
            // unknown: never resume it.
            localStorage.removeItem(STORAGE_KEY_PREFIX + productId);
            return null;
        } catch (e) {
            return null;
        }
    }

    function storeJobId(productId, jobId, workflowId) {
        try {
            if (jobId) {
                localStorage.setItem(STORAGE_KEY_PREFIX + productId, JSON.stringify({
                    jobId:      jobId,
                    workflowId: workflowId || null,
                }));
            } else {
                localStorage.removeItem(STORAGE_KEY_PREFIX + productId);
            }
        } catch (e) { /* storage unavailable */ }
    }

    function saveJobIdToSession(productId, jobId) {
        var body = new URLSearchParams({
            action:     'filecheck_save_job',
            nonce:      filecheck_params.nonce,
            product_id: productId,
            job_id:     jobId || '',
        });
        fetch(filecheck_params.ajax_url, {
            method:      'POST',
            credentials: 'same-origin',
            body:        body,
        }).catch(function(err) {
            console.warn('[Filecheck WooCommerce] Session save failed:', err);
        });
    }

    function init() {
        var p            = filecheck_params;
        var slotSelector = '#fc-slot-' + p.product_id;
        var slot         = document.querySelector(slotSelector);

        if (!slot) return;

        var form = slot.closest('form.cart');

        // The workflow the element is running now. Changes through
        // window.filecheckWoo.setWorkflow().
        var activeWorkflowId = p.workflow_id;
        // Workflows switched away from. A status event from the old job can
        // still be in flight when the switch happens; it must not save that
        // job again.
        var retiredWorkflowIds = {};
        var el = null;

        function setJobInput(jobId) {
            if (!form) return;
            var jobInput = form.querySelector('input[name="filecheck_job_id"]');
            if (jobInput) jobInput.value = jobId || '';
        }

        // Forget the current job everywhere the plugin keeps it: this browser,
        // the WooCommerce session (guests included) and the add-to-cart form.
        function forgetJob() {
            storeJobId(p.product_id, null);
            saveJobIdToSession(p.product_id, null);
            setJobInput(null);
        }

        whenReady().then(function() {
            var config = {
                ...(window?.FILECHECK_CONFIG || {}),
                publishableKey:     p.publishable_key,
                workflowId:         activeWorkflowId,
                mountSelector:      slotSelector,
                agentId:            p.agent_id || null,
            };
            if (p.connector_id) config.connectorId = p.connector_id;
            // Artwork after checkout: 'either' makes the upload optional,
            // 'after_order' shows a notice instead of the upload box. Always
            // set, 'checkout' included: the plugin's setting decides both this
            // page and which order lines are sent as waiting for artwork, so
            // the account default in FILECHECK_CONFIG must not override it.
            config.artworkTiming = p.artwork_timing || 'checkout';

            // Resume a previous job if the customer refreshes the page, but
            // only one started under this same workflow.
            var resumeJobId = getStoredJobId(p.product_id, activeWorkflowId);
            if (resumeJobId) config.jobId = resumeJobId;

            el = window.Filecheck.mount(config);

            if (el) {
                el.on('status', function(e) {
                    if (e.workflowId && retiredWorkflowIds[e.workflowId]) return;

                    // Persist jobId locally so a page refresh can resume
                    storeJobId(p.product_id, e.jobId || null, activeWorkflowId);

                    // Persist to WC session so AJAX cart plugins can read it server-side
                    saveJobIdToSession(p.product_id, e.jobId || null);

                    // Keep hidden input in sync for server-side cart validation
                    setJobInput(e.jobId);
                });
            }

            // Clear stored jobId once the customer successfully adds to cart,
            // so the next visit starts fresh
            if (form) {
                form.addEventListener('submit', function() {
                    storeJobId(p.product_id, null);
                }, { once: true });
            }

        }).catch(function(err) {
            console.error('[Filecheck WooCommerce] Initialization error:', err);
        });

        /**
         * Public API for themes and product-option scripts, e.g. a "Fold"
         * selector that picks a different workflow:
         *
         *   window.filecheckWoo.setWorkflow('wf_gatefold');
         *
         * Switching workflow always starts a new job: the previous job (and
         * any proof the customer approved in it) is left behind, never
         * appended to. reset() starts a new job under the same workflow.
         */
        function setWorkflow(workflowId) {
            if (!workflowId) return false;
            if (workflowId === activeWorkflowId) return true;
            retiredWorkflowIds[activeWorkflowId] = true;
            delete retiredWorkflowIds[workflowId];
            activeWorkflowId = workflowId;
            forgetJob();
            // update({ workflowId }) without a jobId drops the element's
            // current job and starts a new session for the new workflow.
            if (el) el.update({ workflowId: workflowId });
            return true;
        }

        function reset() {
            forgetJob();
            if (el) el.update({ workflowId: activeWorkflowId });
        }

        window.filecheckWoo = {
            productId:   p.product_id,
            setWorkflow: setWorkflow,
            reset:       reset,
            getWorkflow: function() { return activeWorkflowId; },
            getElement:  function() { return el; },
        };
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
