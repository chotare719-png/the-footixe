const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

async function migrate() {
  console.log('Starting migration...');

  try {
    // Add discord_id column
    const { error: discordIdError } = await supabase.rpc('exec_sql', {
      sql: `ALTER TABLE public.weekly_picture ADD COLUMN IF NOT EXISTS discord_id TEXT;`
    });

    if (discordIdError) {
      console.error('Error adding discord_id:', discordIdError.message);
    } else {
      console.log('✓ Successfully added discord_id column');
    }

    // Add author_avatar column
    const { error: avatarError } = await supabase.rpc('exec_sql', {
      sql: `ALTER TABLE public.weekly_picture ADD COLUMN IF NOT EXISTS author_avatar TEXT;`
    });

    if (avatarError) {
      console.error('Error adding author_avatar:', avatarError.message);
    } else {
      console.log('✓ Successfully added author_avatar column');
    }

    console.log('Migration completed!');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrate();
