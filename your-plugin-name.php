<?php
/**
 * Plugin Name: Your Plugin Name
 * Plugin URI: https://your-website.com/your-plugin
 * Description: Brief description of what your plugin does.
 * Version: 1.0.0
 * Author: Your Name
 * Author URI: https://your-website.com
 * License: GPL v2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: your-plugin-textdomain
 * Domain Path: /languages
 * Requires at least: 5.0
 * Tested up to: 6.4
 * Requires PHP: 7.4
 * Network: false
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Define plugin constants
define('YOUR_PLUGIN_VERSION', '1.0.0');
define('YOUR_PLUGIN_FILE', __FILE__);
define('YOUR_PLUGIN_PATH', plugin_dir_path(__FILE__));
define('YOUR_PLUGIN_URL', plugin_dir_url(__FILE__));
define('YOUR_PLUGIN_BASENAME', plugin_basename(__FILE__));

// Autoloader for classes
spl_autoload_register(function ($class_name) {
    // Convert class name to file path
    $class_file = str_replace('_', '-', strtolower($class_name));
    $file_path = YOUR_PLUGIN_PATH . 'includes/class-' . $class_file . '.php';
    
    if (file_exists($file_path)) {
        require_once $file_path;
    }
});

/**
 * Main plugin class
 */
class Your_Plugin_Name {
    
    /**
     * Single instance of the class
     */
    private static $instance = null;
    
    /**
     * Get single instance
     */
    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    /**
     * Constructor
     */
    private function __construct() {
        $this->init_hooks();
        $this->load_dependencies();
    }
    
    /**
     * Initialize WordPress hooks
     */
    private function init_hooks() {
        register_activation_hook(__FILE__, array($this, 'activate'));
        register_deactivation_hook(__FILE__, array($this, 'deactivate'));
        
        add_action('init', array($this, 'init'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_frontend_scripts'));
        add_action('admin_enqueue_scripts', array($this, 'enqueue_admin_scripts'));
    }
    
    /**
     * Load plugin dependencies
     */
    private function load_dependencies() {
        // Load core classes
        require_once YOUR_PLUGIN_PATH . 'includes/class-admin.php';
        require_once YOUR_PLUGIN_PATH . 'includes/class-database.php';
        
        // Load public classes if needed
        if (!is_admin()) {
            require_once YOUR_PLUGIN_PATH . 'public/class-public.php';
        }
    }
    
    /**
     * Initialize plugin
     */
    public function init() {
        // Load text domain for translations
        load_plugin_textdomain('your-plugin-textdomain', false, dirname(YOUR_PLUGIN_BASENAME) . '/languages');
        
        // Initialize admin
        if (is_admin()) {
            new Your_Plugin_Admin();
        }
        
        // Initialize public functionality
        if (!is_admin()) {
            new Your_Plugin_Public();
        }
    }
    
    /**
     * Enqueue frontend scripts and styles
     */
    public function enqueue_frontend_scripts() {
        wp_enqueue_style(
            'your-plugin-frontend',
            YOUR_PLUGIN_URL . 'assets/css/frontend.css',
            array(),
            YOUR_PLUGIN_VERSION
        );
        
        wp_enqueue_script(
            'your-plugin-frontend',
            YOUR_PLUGIN_URL . 'assets/js/frontend.js',
            array('jquery'),
            YOUR_PLUGIN_VERSION,
            true
        );
    }
    
    /**
     * Enqueue admin scripts and styles
     */
    public function enqueue_admin_scripts($hook) {
        // Only load on plugin admin pages
        if (strpos($hook, 'your-plugin') === false) {
            return;
        }
        
        wp_enqueue_style(
            'your-plugin-admin',
            YOUR_PLUGIN_URL . 'assets/css/admin.css',
            array(),
            YOUR_PLUGIN_VERSION
        );
        
        wp_enqueue_script(
            'your-plugin-admin',
            YOUR_PLUGIN_URL . 'assets/js/admin.js',
            array('jquery'),
            YOUR_PLUGIN_VERSION,
            true
        );
        
        // Localize script for AJAX
        wp_localize_script('your-plugin-admin', 'yourPluginAdmin', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('your_plugin_nonce'),
            'strings' => array(
                'confirm_delete' => __('Are you sure you want to delete this item?', 'your-plugin-textdomain'),
                'error_occurred' => __('An error occurred. Please try again.', 'your-plugin-textdomain'),
            )
        ));
    }
    
    /**
     * Plugin activation
     */
    public function activate() {
        // Create database tables
        $database = new Your_Plugin_Database();
        $database->create_tables();
        
        // Set default options
        $this->set_default_options();
        
        // Flush rewrite rules
        flush_rewrite_rules();
    }
    
    /**
     * Plugin deactivation
     */
    public function deactivate() {
        // Flush rewrite rules
        flush_rewrite_rules();
    }
    
    /**
     * Set default plugin options
     */
    private function set_default_options() {
        $default_options = array(
            'version' => YOUR_PLUGIN_VERSION,
            'settings' => array(
                // Add your default settings here
            )
        );
        
        add_option('your_plugin_options', $default_options);
    }
}

// Initialize the plugin
function your_plugin_init() {
    return Your_Plugin_Name::get_instance();
}

// Start the plugin
your_plugin_init();
