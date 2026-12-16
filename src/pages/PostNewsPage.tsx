import { postFormSignal } from "../state/globalState";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "../supa-base-client";
import { useState } from "preact/hooks";
import TitleInput from "./postNewsPage/TitleInput";
import BlockEditor from "./postNewsPage/BlockEditor";
import { extractMeta } from "./postNewsPage/contentMeta";

interface PostInput {
  title: string;
  content: any[];
  ingress: string;
  tags: string[];
  country: string;
  state: string;
  city: string;
}

const createPost = async (post: PostInput) => {
  const { data: userData } = await supabase.auth.getUser();
  if (!userData?.user?.id) throw new Error("User not authenticated");

  const { data, error } = await supabase
    .from("Posts")
    .insert([{ ...post, user_id: userData.user.id }]);
  if (error) throw new Error(error.message);
  return data;
};

const PostNewsPage = () => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { mutate } = useMutation({
    mutationFn: createPost,
    onError: (error: any) => {
      setErrorMsg(error.message);
    },
    onSuccess: () => {
      setErrorMsg(null);
      // Reset only after the post is saved, so a failure keeps the draft.
      postFormSignal.value = { title: "", content: [] };
    },
  });

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    const meta = extractMeta(postFormSignal.value.content);
    mutate({
      title: postFormSignal.value.title || "",
      content: meta.story,
      ingress: meta.ingress,
      tags: meta.tags,
      country: meta.country,
      state: meta.state,
      city: meta.city,
    });
  };

  return (
    <>
      <h1 class="sr-only">Post News Story form</h1>
      <form
        onSubmit={handleSubmit}
        class="form-control mx-auto w-full max-w-2xl p-4"
      >
        <TitleInput />
        <label class="label">
          <span class="label-text">Story</span>
        </label>
        <div class="border-base-300 bg-base-100 mb-2 rounded-lg border p-3 text-left">
          <BlockEditor />
        </div>

        {errorMsg && <div class="alert alert-error mb-4">{errorMsg}</div>}
        <button type="submit" class="btn btn-primary w-full">
          Submit
        </button>
      </form>
    </>
  );
};

export default PostNewsPage;
