const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addColumn() {
  console.log('Adding f8_connect column to site_settings table...\n');

  try {
    const { error } = await supabase.rpc('exec_sql', {
      sql: `ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS f8_connect TEXT DEFAULT 'connect 87.237.54.68';`
    });

    if (error) {
      console.error('Error adding f8_connect column:', error.message);
      console.log('\nTrying alternative method...\n');
      
      const response = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({
          sql: `ALTER TABLE public.site_settings ADD COLUMN IF NOT EXISTS f8_connect TEXT DEFAULT 'connect 87.237.54.68';`
        })
      });
      
      if (response.ok) {
        console.log('✓ Successfully added f8_connect column (via REST API)');
      } else {
        const errorText = await response.text();
        console.error('✗ REST API error:', errorText);
      }
    } else {
      console.log('✓ Successfully added f8_connect column\n');
    }

    console.log('Migration completed!');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
}

addColumn();
