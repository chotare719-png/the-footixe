const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function addColumns() {
  console.log('Starting migration...\n');

  // Try to add author_avatar column
  console.log('Adding author_avatar column...');
  const { error: avatarError } = await supabase.rpc('exec_sql', {
    sql: `ALTER TABLE public.weekly_picture ADD COLUMN IF NOT EXISTS author_avatar TEXT;`
  });

  if (avatarError) {
    console.error('✗ Error adding author_avatar:', avatarError.message);
    console.log('Trying alternative method...\n');
    
    // Try using raw SQL via REST API
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({
          sql: `ALTER TABLE public.weekly_picture ADD COLUMN IF NOT EXISTS author_avatar TEXT;`
        })
      });
      
      if (response.ok) {
        console.log('✓ Successfully added author_avatar column (via REST API)');
      } else {
        const errorText = await response.text();
        console.error('✗ REST API error:', errorText);
      }
    } catch (err) {
      console.error('✗ Exception:', err.message);
    }
  } else {
    console.log('✓ Successfully added author_avatar column\n');
  }

  // Try to add discord_id column
  console.log('Adding discord_id column...');
  const { error: discordError } = await supabase.rpc('exec_sql', {
    sql: `ALTER TABLE public.weekly_picture ADD COLUMN IF NOT EXISTS discord_id TEXT;`
  });

  if (discordError) {
    console.error('✗ Error adding discord_id:', discordError.message);
    console.log('Trying alternative method...\n');
    
    // Try using raw SQL via REST API
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/rpc/exec_sql`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': supabaseKey,
          'Authorization': `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({
          sql: `ALTER TABLE public.weekly_picture ADD COLUMN IF NOT EXISTS discord_id TEXT;`
        })
      });
      
      if (response.ok) {
        console.log('✓ Successfully added discord_id column (via REST API)');
      } else {
        const errorText = await response.text();
        console.error('✗ REST API error:', errorText);
      }
    } catch (err) {
      console.error('✗ Exception:', err.message);
    }
  } else {
    console.log('✓ Successfully added discord_id column\n');
  }

  console.log('Migration completed!');
  process.exit(0);
}

addColumns().catch(err => {
  console.error('Migration failed:', err);
  process.exit(1);
});
