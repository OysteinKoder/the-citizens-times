import { useCreateBlockNote, useEditorChange } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/shadcn";
import "@blocknote/shadcn/style.css";
import { supabase } from "../../supa-base-client";
import { postFormSignal } from "../../state/globalState";

// BlockNote calls this when a file is dropped, pasted or picked; we host
// images in the public "post-images" bucket under posts/<user_id>/.
const uploadFile = async (file: File) => {
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user?.id) throw new Error("Not authenticated");
  const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
  const path = `posts/${userData.user.id}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage
    .from("post-images")
    .upload(path, file);
  if (error) throw new Error(error.message);
  return supabase.storage.from("post-images").getPublicUrl(path).data.publicUrl;
};

const BlockEditor = () => {
  const editor = useCreateBlockNote({
    // BlockNote rejects an empty array; undefined gives it the default paragraph.
    initialContent: postFormSignal.value.content?.length
      ? postFormSignal.value.content
      : undefined,
    uploadFile,
  });
  useEditorChange((ed) => {
    postFormSignal.value = { ...postFormSignal.value, content: ed.document };
  }, editor);
  return <BlockNoteView editor={editor} />;
};

export default BlockEditor;
