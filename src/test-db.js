import supabase from "./db.js";

const testDb = async (req, res) => {
  try {
    // Test query: select from a test table (create 'test_table' in Supabase if it doesn't exist)
    const { data, error } = await supabase.from('users').select('*').limit(1);
    if (error) throw error;
    res.json({ message: "DB connected successfully", data });
  } catch (error) {
    console.error("DB ERROR:", error.message, error.stack);
    res.status(500).json({ error: "DB connection failed", details: error.message });
  }
};

export default testDb;
