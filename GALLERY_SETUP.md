# Gallery Images Table Setup

## Instructions

To create the `gallery_images` table in Supabase, follow these steps:

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor** (left sidebar)
3. Click **New Query**
4. Copy and paste the SQL code below
5. Click **Run** to execute

## SQL Code

```sql
-- Create gallery_images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT NOT NULL,
  photographer TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_gallery_images_created_at ON gallery_images(created_at DESC);

-- Enable Row Level Security
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON gallery_images
  FOR SELECT
  USING (true);

-- Create policy to allow authenticated users to insert
CREATE POLICY "Allow authenticated insert" ON gallery_images
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Create policy to allow authenticated users to update
CREATE POLICY "Allow authenticated update" ON gallery_images
  FOR UPDATE
  USING (auth.role() = 'authenticated');

-- Create policy to allow authenticated users to delete
CREATE POLICY "Allow authenticated delete" ON gallery_images
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_gallery_images_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger
CREATE TRIGGER update_gallery_images_updated_at_trigger
  BEFORE UPDATE ON gallery_images
  FOR EACH ROW
  EXECUTE FUNCTION update_gallery_images_updated_at();
```

## Verification

After running the SQL, you can verify the table was created by:

1. Going to **Table Editor** in Supabase
2. Looking for `gallery_images` in the list of tables
3. Checking that it has the following columns:
   - `id` (uuid)
   - `title` (text)
   - `description` (text)
   - `image_url` (text)
   - `photographer` (text)
   - `created_at` (timestamptz)
   - `updated_at` (timestamptz)

## Testing

You can test the gallery API by:

1. Opening the Admin Panel
2. Navigating to the **Gallery** tab
3. Adding a new image with:
   - Title: "Test Image"
   - Image URL: "https://example.com/image.jpg"
   - Photographer: "Test Photographer" (optional)
   - Description: "Test description" (optional)
4. Clicking "إضافة الصورة" (Add Image)

The image should appear in the gallery grid below.
