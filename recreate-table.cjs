const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function recreateTable() {
  console.log('Recreating server_config table...\n');

  try {
    // Delete all rows
    const { error: deleteError } = await supabase
      .from('server_config')
      .delete()
      .neq('id', 0);

    if (deleteError) {
      console.error('Error deleting rows:', deleteError.message);
    } else {
      console.log('✓ Deleted all rows');
    }

    // Insert new row with all fields
    const { data, error: insertError } = await supabase
      .from('server_config')
      .insert({
        f8_connect: 'connect 87.237.54.68'
      })
      .select();

    if (insertError) {
      console.error('Error inserting row:', insertError.message);
    } else {
      console.log('✓ Inserted new row:', data);
    }

    process.exit(0);
  } catch (err) {
    console.error('Failed:', err);
    process.exit(1);
  }
}

recreateTable();
