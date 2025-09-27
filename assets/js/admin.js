/**
 * Admin JavaScript for Your Plugin Name
 */

(function($) {
    'use strict';

    // Initialize when document is ready
    $(document).ready(function() {
        YourPluginAdmin.init();
    });

    /**
     * Admin functionality object
     */
    window.YourPluginAdmin = {
        
        /**
         * Initialize admin functionality
         */
        init: function() {
            this.bindEvents();
            this.initComponents();
        },

        /**
         * Bind event handlers
         */
        bindEvents: function() {
            // Form submissions
            $(document).on('submit', '.your-plugin-form', this.handleFormSubmit);
            
            // Button clicks
            $(document).on('click', '.your-plugin-button', this.handleButtonClick);
            
            // Delete confirmations
            $(document).on('click', '.your-plugin-delete', this.handleDelete);
            
            // AJAX actions
            $(document).on('click', '.your-plugin-ajax', this.handleAjaxAction);
        },

        /**
         * Initialize components
         */
        initComponents: function() {
            // Initialize any components here
            this.initDatePickers();
            this.initSelects();
        },

        /**
         * Handle form submissions
         */
        handleFormSubmit: function(e) {
            e.preventDefault();
            
            var $form = $(this);
            var $submitBtn = $form.find('input[type="submit"], button[type="submit"]');
            
            // Show loading state
            YourPluginAdmin.setLoading($submitBtn, true);
            
            // Prepare form data
            var formData = new FormData(this);
            formData.append('action', 'your_plugin_action');
            formData.append('action_type', 'save_data');
            formData.append('nonce', yourPluginAdmin.nonce);
            
            // Send AJAX request
            $.ajax({
                url: yourPluginAdmin.ajax_url,
                type: 'POST',
                data: formData,
                processData: false,
                contentType: false,
                success: function(response) {
                    if (response.success) {
                        YourPluginAdmin.showMessage(response.data, 'success');
                        $form[0].reset();
                    } else {
                        YourPluginAdmin.showMessage(response.data, 'error');
                    }
                },
                error: function() {
                    YourPluginAdmin.showMessage('An error occurred. Please try again.', 'error');
                },
                complete: function() {
                    YourPluginAdmin.setLoading($submitBtn, false);
                }
            });
        },

        /**
         * Handle button clicks
         */
        handleButtonClick: function(e) {
            e.preventDefault();
            
            var $btn = $(this);
            var action = $btn.data('action');
            
            switch (action) {
                case 'refresh':
                    YourPluginAdmin.refreshData();
                    break;
                case 'export':
                    YourPluginAdmin.exportData();
                    break;
                case 'import':
                    YourPluginAdmin.importData();
                    break;
            }
        },

        /**
         * Handle delete confirmations
         */
        handleDelete: function(e) {
            e.preventDefault();
            
            if (!confirm(yourPluginAdmin.strings.confirm_delete)) {
                return;
            }
            
            var $btn = $(this);
            var id = $btn.data('id');
            
            YourPluginAdmin.setLoading($btn, true);
            
            $.ajax({
                url: yourPluginAdmin.ajax_url,
                type: 'POST',
                data: {
                    action: 'your_plugin_action',
                    action_type: 'delete_data',
                    id: id,
                    nonce: yourPluginAdmin.nonce
                },
                success: function(response) {
                    if (response.success) {
                        $btn.closest('tr, .item').fadeOut(300, function() {
                            $(this).remove();
                        });
                        YourPluginAdmin.showMessage(response.data, 'success');
                    } else {
                        YourPluginAdmin.showMessage(response.data, 'error');
                    }
                },
                error: function() {
                    YourPluginAdmin.showMessage('An error occurred. Please try again.', 'error');
                },
                complete: function() {
                    YourPluginAdmin.setLoading($btn, false);
                }
            });
        },

        /**
         * Handle AJAX actions
         */
        handleAjaxAction: function(e) {
            e.preventDefault();
            
            var $btn = $(this);
            var actionType = $btn.data('action-type');
            
            YourPluginAdmin.setLoading($btn, true);
            
            $.ajax({
                url: yourPluginAdmin.ajax_url,
                type: 'POST',
                data: {
                    action: 'your_plugin_action',
                    action_type: actionType,
                    nonce: yourPluginAdmin.nonce
                },
                success: function(response) {
                    if (response.success) {
                        YourPluginAdmin.showMessage(response.data, 'success');
                        if (typeof response.data.updateUI === 'function') {
                            response.data.updateUI();
                        }
                    } else {
                        YourPluginAdmin.showMessage(response.data, 'error');
                    }
                },
                error: function() {
                    YourPluginAdmin.showMessage('An error occurred. Please try again.', 'error');
                },
                complete: function() {
                    YourPluginAdmin.setLoading($btn, false);
                }
            });
        },

        /**
         * Set loading state for element
         */
        setLoading: function($element, loading) {
            if (loading) {
                $element.prop('disabled', true).addClass('loading');
                if (!$element.find('.spinner').length) {
                    $element.append('<span class="spinner is-active"></span>');
                }
            } else {
                $element.prop('disabled', false).removeClass('loading');
                $element.find('.spinner').remove();
            }
        },

        /**
         * Show message to user
         */
        showMessage: function(message, type) {
            type = type || 'info';
            
            var $message = $('<div class="notice notice-' + type + ' is-dismissible"><p>' + message + '</p></div>');
            
            $('.wrap h1').after($message);
            
            // Auto-dismiss after 5 seconds
            setTimeout(function() {
                $message.fadeOut(300, function() {
                    $(this).remove();
                });
            }, 5000);
        },

        /**
         * Refresh data
         */
        refreshData: function() {
            location.reload();
        },

        /**
         * Export data
         */
        exportData: function() {
            window.location.href = yourPluginAdmin.ajax_url + '?action=your_plugin_export';
        },

        /**
         * Import data
         */
        importData: function() {
            // Implement import functionality
            console.log('Import functionality to be implemented');
        },

        /**
         * Initialize date pickers
         */
        initDatePickers: function() {
            if ($.fn.datepicker) {
                $('.datepicker').datepicker({
                    dateFormat: 'yy-mm-dd'
                });
            }
        },

        /**
         * Initialize enhanced selects
         */
        initSelects: function() {
            if ($.fn.select2) {
                $('.select2').select2({
                    width: '100%'
                });
            }
        }
    };

})(jQuery);
