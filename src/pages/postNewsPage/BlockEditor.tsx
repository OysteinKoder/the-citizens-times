import { BlockNoteSchema, defaultBlockSpecs } from "@blocknote/core";
import { useCreateBlockNote, useEditorChange } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/shadcn";
import "@blocknote/shadcn/style.css";
import { supabase } from "../../supa-base-client";
import { postFormSignal } from "../../state/globalState";
import {
  META_BLOCK_TYPES,
  ingressBlock,
  locationBlock,
  tagsBlock,
} from "./metaBlocks";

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

// Stable schema: default blocks plus the meta blocks that replace the
// removed form fields.
const schema = BlockNoteSchema.create({
  blockSpecs: {
    ...defaultBlockSpecs,
    ingress: ingressBlock,
    postTags: tagsBlock,
    postLocation: locationBlock,
  },
});

// The meta blocks always sit at the top of the story, right under the title:
// kept if a saved draft has them, empty defaults otherwise.
const withMetaBlocks = (content: any[]): any[] => {
  const get = (type: string) => content.find((b: any) => b.type === type);
  return [
    get("ingress") ?? { type: "ingress", props: { text: "" } },
    get("postTags") ?? { type: "postTags", props: { tags: "" } },
    get("postLocation") ?? {
      type: "postLocation",
      props: { country: "", state: "", city: "" },
    },
    ...content.filter((b: any) => !META_BLOCK_TYPES.includes(b.type)),
  ];
};

const BlockEditor = () => {
  const editor = useCreateBlockNote({
    // BlockNote rejects an empty array; seed an empty paragraph for a fresh form.
    initialContent: withMetaBlocks(
      postFormSignal.value.content?.length
        ? postFormSignal.value.content
        : [{ type: "paragraph" }],
    ),
    schema,
    uploadFile,
  });
  useEditorChange((ed) => {
    postFormSignal.value = { ...postFormSignal.value, content: ed.document };
  }, editor);
  return <BlockNoteView editor={editor} />;
};

export default BlockEditor;
