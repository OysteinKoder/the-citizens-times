ALTER TABLE "public"."Posts"
  DROP COLUMN "main_text";

ALTER TABLE "public"."Posts"
  ADD COLUMN "content" jsonb NOT NULL DEFAULT '[]'::jsonb;

CREATE POLICY "post_images_insert_own" ON "storage"."objects"
  FOR INSERT
  TO "authenticated"
  WITH CHECK (((bucket_id = 'post-images'::text) AND ((storage.foldername(name))[1] = 'posts'::text) AND ((storage.foldername(name))[2] = (auth.uid())::text)));

CREATE POLICY "post_images_public_read" ON "storage"."objects"
  FOR SELECT
  TO PUBLIC
  USING ((bucket_id = 'post-images'::text));

