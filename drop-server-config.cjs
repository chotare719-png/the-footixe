const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function dropTable() {
  console.log('Dropping server_config table...\n');

  try {
    const { error } = await supabase.rpc('exec_sql', {
      sql: `DROP TABLE IF EXISTS public.server_config;`
    });

    if (error) {
      console.error('Error dropping table:', error.message);
    } else {
      console.log('✓ Successfully dropped server_config table\n');
    }

    process.exit(0);
  } catch (err) {
    console.error('Failed:', err);
    process.exit(1);
  }
}

dropTable();
