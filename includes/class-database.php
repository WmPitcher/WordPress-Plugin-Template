<?php
/**
 * Database functionality for Your Plugin Name
 *
 * @package Your_Plugin_Name
 * @since 1.0.0
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Database class
 */
class Your_Plugin_Database {
    
    /**
     * WordPress database object
     */
    private $wpdb;
    
    /**
     * Database prefix
     */
    private $prefix;
    
    /**
     * Constructor
     */
    public function __construct() {
        global $wpdb;
        $this->wpdb = $wpdb;
        $this->prefix = $wpdb->prefix . 'your_plugin_';
    }
    
    /**
     * Create database tables
     */
    public function create_tables() {
        $this->create_sample_table();
    }
    
    /**
     * Create sample table
     */
    private function create_sample_table() {
        $table_name = $this->prefix . 'sample_data';
        
        $charset_collate = $this->wpdb->get_charset_collate();
        
        $sql = "CREATE TABLE $table_name (
            id mediumint(9) NOT NULL AUTO_INCREMENT,
            name varchar(100) NOT NULL,
            email varchar(100) NOT NULL,
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            updated_at datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY email (email)
        ) $charset_collate;";
        
        require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
        dbDelta($sql);
    }
    
    /**
     * Insert sample data
     */
    public function insert_sample_data($name, $email) {
        $table_name = $this->prefix . 'sample_data';
        
        $result = $this->wpdb->insert(
            $table_name,
            array(
                'name' => sanitize_text_field($name),
                'email' => sanitize_email($email),
            ),
            array('%s', '%s')
        );
        
        if ($result === false) {
            return false;
        }
        
        return $this->wpdb->insert_id;
    }
    
    /**
     * Get sample data
     */
    public function get_sample_data($id = null) {
        $table_name = $this->prefix . 'sample_data';
        
        if ($id) {
            $sql = $this->wpdb->prepare("SELECT * FROM $table_name WHERE id = %d", $id);
            return $this->wpdb->get_row($sql);
        }
        
        return $this->wpdb->get_results("SELECT * FROM $table_name ORDER BY created_at DESC");
    }
    
    /**
     * Update sample data
     */
    public function update_sample_data($id, $name, $email) {
        $table_name = $this->prefix . 'sample_data';
        
        $result = $this->wpdb->update(
            $table_name,
            array(
                'name' => sanitize_text_field($name),
                'email' => sanitize_email($email),
            ),
            array('id' => intval($id)),
            array('%s', '%s'),
            array('%d')
        );
        
        return $result !== false;
    }
    
    /**
     * Delete sample data
     */
    public function delete_sample_data($id) {
        $table_name = $this->prefix . 'sample_data';
        
        $result = $this->wpdb->delete(
            $table_name,
            array('id' => intval($id)),
            array('%d')
        );
        
        return $result !== false;
    }
    
    /**
     * Get table names
     */
    public function get_table_names() {
        $tables = array();
        
        // Add your table names here
        $tables[] = $this->prefix . 'sample_data';
        
        return $tables;
    }
    
    /**
     * Drop all plugin tables
     */
    public function drop_tables() {
        $tables = $this->get_table_names();
        
        foreach ($tables as $table) {
            $this->wpdb->query("DROP TABLE IF EXISTS $table");
        }
    }
}
