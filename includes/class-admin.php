<?php
/**
 * Admin functionality for Your Plugin Name
 *
 * @package Your_Plugin_Name
 * @since 1.0.0
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Admin class
 */
class Your_Plugin_Admin {
    
    /**
     * Constructor
     */
    public function __construct() {
        add_action('admin_menu', array($this, 'add_admin_menu'));
        add_action('admin_init', array($this, 'register_settings'));
        add_action('wp_ajax_your_plugin_action', array($this, 'handle_ajax_action'));
        add_action('wp_ajax_nopriv_your_plugin_action', array($this, 'handle_ajax_action'));
    }
    
    /**
     * Add admin menu
     */
    public function add_admin_menu() {
        add_menu_page(
            __('Your Plugin Settings', 'your-plugin-textdomain'),
            __('Your Plugin', 'your-plugin-textdomain'),
            'manage_options',
            'your-plugin-settings',
            array($this, 'settings_page'),
            'dashicons-admin-generic',
            30
        );
        
        add_submenu_page(
            'your-plugin-settings',
            __('Settings', 'your-plugin-textdomain'),
            __('Settings', 'your-plugin-textdomain'),
            'manage_options',
            'your-plugin-settings',
            array($this, 'settings_page')
        );
        
        add_submenu_page(
            'your-plugin-settings',
            __('Help', 'your-plugin-textdomain'),
            __('Help', 'your-plugin-textdomain'),
            'manage_options',
            'your-plugin-help',
            array($this, 'help_page')
        );
    }
    
    /**
     * Register settings
     */
    public function register_settings() {
        register_setting('your_plugin_settings', 'your_plugin_options');
        
        add_settings_section(
            'your_plugin_general',
            __('General Settings', 'your-plugin-textdomain'),
            array($this, 'general_section_callback'),
            'your_plugin_settings'
        );
        
        add_settings_field(
            'your_plugin_option_1',
            __('Option 1', 'your-plugin-textdomain'),
            array($this, 'option_1_callback'),
            'your_plugin_settings',
            'your_plugin_general'
        );
    }
    
    /**
     * General section callback
     */
    public function general_section_callback() {
        echo '<p>' . __('Configure your plugin settings below.', 'your-plugin-textdomain') . '</p>';
    }
    
    /**
     * Option 1 callback
     */
    public function option_1_callback() {
        $options = get_option('your_plugin_options');
        $value = isset($options['option_1']) ? $options['option_1'] : '';
        
        echo '<input type="text" name="your_plugin_options[option_1]" value="' . esc_attr($value) . '" class="regular-text" />';
        echo '<p class="description">' . __('Description of this option.', 'your-plugin-textdomain') . '</p>';
    }
    
    /**
     * Settings page
     */
    public function settings_page() {
        ?>
        <div class="wrap">
            <h1><?php echo esc_html(get_admin_page_title()); ?></h1>
            
            <form method="post" action="options.php">
                <?php
                settings_fields('your_plugin_settings');
                do_settings_sections('your_plugin_settings');
                submit_button();
                ?>
            </form>
        </div>
        <?php
    }
    
    /**
     * Help page
     */
    public function help_page() {
        ?>
        <div class="wrap">
            <h1><?php _e('Plugin Help', 'your-plugin-textdomain'); ?></h1>
            
            <div class="card">
                <h2><?php _e('Getting Started', 'your-plugin-textdomain'); ?></h2>
                <p><?php _e('This plugin helps you...', 'your-plugin-textdomain'); ?></p>
            </div>
            
            <div class="card">
                <h2><?php _e('Shortcodes', 'your-plugin-textdomain'); ?></h2>
                <p><?php _e('Use the following shortcodes:', 'your-plugin-textdomain'); ?></p>
                <ul>
                    <li><code>[your_plugin_shortcode]</code> - <?php _e('Description of shortcode', 'your-plugin-textdomain'); ?></li>
                </ul>
            </div>
        </div>
        <?php
    }
    
    /**
     * Handle AJAX actions
     */
    public function handle_ajax_action() {
        // Verify nonce
        if (!wp_verify_nonce($_POST['nonce'], 'your_plugin_nonce')) {
            wp_die(__('Security check failed', 'your-plugin-textdomain'));
        }
        
        // Check user permissions
        if (!current_user_can('manage_options')) {
            wp_die(__('Insufficient permissions', 'your-plugin-textdomain'));
        }
        
        // Handle the action
        $action = sanitize_text_field($_POST['action_type']);
        
        switch ($action) {
            case 'save_data':
                $this->save_data();
                break;
            case 'delete_data':
                $this->delete_data();
                break;
            default:
                wp_send_json_error(__('Invalid action', 'your-plugin-textdomain'));
        }
    }
    
    /**
     * Save data via AJAX
     */
    private function save_data() {
        // Process and save data
        $data = sanitize_text_field($_POST['data']);
        
        // Your save logic here
        
        wp_send_json_success(__('Data saved successfully', 'your-plugin-textdomain'));
    }
    
    /**
     * Delete data via AJAX
     */
    private function delete_data() {
        // Process deletion
        $id = intval($_POST['id']);
        
        // Your deletion logic here
        
        wp_send_json_success(__('Data deleted successfully', 'your-plugin-textdomain'));
    }
}
