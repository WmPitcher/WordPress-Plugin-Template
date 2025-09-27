/**
 * Frontend JavaScript for Your Plugin Name
 */

(function($) {
    'use strict';

    // Initialize when document is ready
    $(document).ready(function() {
        YourPluginFrontend.init();
    });

    /**
     * Frontend functionality object
     */
    window.YourPluginFrontend = {
        
        /**
         * Initialize frontend functionality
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
            
            // Input changes
            $(document).on('change', '.your-plugin-input', this.handleInputChange);
            
            // AJAX actions
            $(document).on('click', '.your-plugin-ajax', this.handleAjaxAction);
        },

        /**
         * Initialize components
         */
        initComponents: function() {
            // Initialize any components here
            this.initValidation();
            this.initTooltips();
        },

        /**
         * Handle form submissions
         */
        handleFormSubmit: function(e) {
            e.preventDefault();
            
            var $form = $(this);
            var $submitBtn = $form.find('input[type="submit"], button[type="submit"]');
            
            // Validate form
            if (!YourPluginFrontend.validateForm($form)) {
                return;
            }
            
            // Show loading state
            YourPluginFrontend.setLoading($submitBtn, true);
            
            // Prepare form data
            var formData = new FormData(this);
            formData.append('action', 'your_plugin_frontend_action');
            formData.append('nonce', yourPluginFrontend.nonce);
            
            // Send AJAX request
            $.ajax({
                url: yourPluginFrontend.ajax_url,
                type: 'POST',
                data: formData,
                processData: false,
                contentType: false,
                success: function(response) {
                    if (response.success) {
                        YourPluginFrontend.showMessage(response.data, 'success');
                        $form[0].reset();
                    } else {
                        YourPluginFrontend.showMessage(response.data, 'error');
                    }
                },
                error: function() {
                    YourPluginFrontend.showMessage('An error occurred. Please try again.', 'error');
                },
                complete: function() {
                    YourPluginFrontend.setLoading($submitBtn, false);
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
                case 'toggle':
                    YourPluginFrontend.toggleContent($btn);
                    break;
                case 'modal':
                    YourPluginFrontend.openModal($btn);
                    break;
                case 'close':
                    YourPluginFrontend.closeModal($btn);
                    break;
            }
        },

        /**
         * Handle input changes
         */
        handleInputChange: function(e) {
            var $input = $(this);
            var $form = $input.closest('form');
            
            // Real-time validation
            YourPluginFrontend.validateField($input);
            
            // Auto-save functionality
            if ($input.hasClass('auto-save')) {
                YourPluginFrontend.autoSave($form);
            }
        },

        /**
         * Handle AJAX actions
         */
        handleAjaxAction: function(e) {
            e.preventDefault();
            
            var $btn = $(this);
            var actionType = $btn.data('action-type');
            var data = $btn.data('ajax-data') || {};
            
            YourPluginFrontend.setLoading($btn, true);
            
            $.ajax({
                url: yourPluginFrontend.ajax_url,
                type: 'POST',
                data: $.extend({
                    action: 'your_plugin_frontend_action',
                    action_type: actionType,
                    nonce: yourPluginFrontend.nonce
                }, data),
                success: function(response) {
                    if (response.success) {
                        YourPluginFrontend.showMessage(response.data, 'success');
                        if (typeof response.data.updateUI === 'function') {
                            response.data.updateUI();
                        }
                    } else {
                        YourPluginFrontend.showMessage(response.data, 'error');
                    }
                },
                error: function() {
                    YourPluginFrontend.showMessage('An error occurred. Please try again.', 'error');
                },
                complete: function() {
                    YourPluginFrontend.setLoading($btn, false);
                }
            });
        },

        /**
         * Validate form
         */
        validateForm: function($form) {
            var isValid = true;
            
            $form.find('[required]').each(function() {
                if (!YourPluginFrontend.validateField($(this))) {
                    isValid = false;
                }
            });
            
            return isValid;
        },

        /**
         * Validate individual field
         */
        validateField: function($field) {
            var value = $field.val().trim();
            var isValid = true;
            var errorMessage = '';
            
            // Required field check
            if ($field.prop('required') && !value) {
                isValid = false;
                errorMessage = 'This field is required.';
            }
            
            // Email validation
            if ($field.attr('type') === 'email' && value) {
                var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address.';
                }
            }
            
            // Show/hide error message
            YourPluginFrontend.showFieldError($field, errorMessage);
            
            return isValid;
        },

        /**
         * Show field error
         */
        showFieldError: function($field, message) {
            var $error = $field.siblings('.field-error');
            
            if (message) {
                if ($error.length === 0) {
                    $field.after('<span class="field-error">' + message + '</span>');
                } else {
                    $error.text(message);
                }
                $field.addClass('error');
            } else {
                $error.remove();
                $field.removeClass('error');
            }
        },

        /**
         * Set loading state for element
         */
        setLoading: function($element, loading) {
            if (loading) {
                $element.prop('disabled', true).addClass('loading');
                if (!$element.find('.your-plugin-spinner').length) {
                    $element.append('<span class="your-plugin-spinner"></span>');
                }
            } else {
                $element.prop('disabled', false).removeClass('loading');
                $element.find('.your-plugin-spinner').remove();
            }
        },

        /**
         * Show message to user
         */
        showMessage: function(message, type) {
            type = type || 'info';
            
            var $message = $('<div class="your-plugin-message ' + type + '">' + message + '</div>');
            
            $('.your-plugin-shortcode').prepend($message);
            
            // Auto-dismiss after 5 seconds
            setTimeout(function() {
                $message.fadeOut(300, function() {
                    $(this).remove();
                });
            }, 5000);
        },

        /**
         * Toggle content visibility
         */
        toggleContent: function($btn) {
            var target = $btn.data('target');
            var $target = $(target);
            
            $target.slideToggle(300);
            
            // Update button text
            var isVisible = $target.is(':visible');
            var showText = $btn.data('show-text') || 'Show';
            var hideText = $btn.data('hide-text') || 'Hide';
            
            $btn.text(isVisible ? hideText : showText);
        },

        /**
         * Open modal
         */
        openModal: function($btn) {
            var modalId = $btn.data('modal');
            var $modal = $('#' + modalId);
            
            if ($modal.length) {
                $modal.fadeIn(300);
                $('body').addClass('modal-open');
            }
        },

        /**
         * Close modal
         */
        closeModal: function($btn) {
            var $modal = $btn.closest('.modal');
            
            $modal.fadeOut(300);
            $('body').removeClass('modal-open');
        },

        /**
         * Auto-save form data
         */
        autoSave: function($form) {
            var formData = new FormData($form[0]);
            formData.append('action', 'your_plugin_auto_save');
            formData.append('nonce', yourPluginFrontend.nonce);
            
            $.ajax({
                url: yourPluginFrontend.ajax_url,
                type: 'POST',
                data: formData,
                processData: false,
                contentType: false,
                success: function(response) {
                    if (response.success) {
                        // Show subtle save indicator
                        YourPluginFrontend.showSaveIndicator();
                    }
                }
            });
        },

        /**
         * Show save indicator
         */
        showSaveIndicator: function() {
            var $indicator = $('.save-indicator');
            
            if ($indicator.length === 0) {
                $indicator = $('<span class="save-indicator">Saved</span>');
                $('body').append($indicator);
            }
            
            $indicator.fadeIn(200).delay(1000).fadeOut(200);
        },

        /**
         * Initialize validation
         */
        initValidation: function() {
            // Add any validation initialization here
        },

        /**
         * Initialize tooltips
         */
        initTooltips: function() {
            // Add tooltip functionality if needed
        }
    };

})(jQuery);
