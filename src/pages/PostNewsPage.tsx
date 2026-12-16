import { postFormSignal } from "../state/globalState";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "../supa-base-client";
import { useState } from "preact/hooks";
import TitleInput from "./postNewsPage/TitleInput";
import IngressInput from "./postNewsPage/IngressInput";
import BlockEditor from "./postNewsPage/BlockEditor";
import TagsInput from "./postNewsPage/TagsInput";
import CountryStateCityFields from "../components/CountryStateCityFields";

interface PostInput {
  title: string;
  ingress: string;
  content: any[];
  tags: string[];
  country: string;
  state: string;
  city: string;
  image: string;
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
      postFormSignal.value = {
        title: "",
        ingress: "",
        content: [],
        mainPicture: "",
        tags: [],
        country: "USA",
        state: "",
        city: "",
      };
    },
  });

  const handleSubmit = (e: Event) => {
    if (postFormSignal.value.tags.length > 0) {
      e.preventDefault();
      const post: PostInput = {
        title: postFormSignal.value.title || "",
        ingress: postFormSignal.value.ingress || "",
        content: postFormSignal.value.content,
        tags: postFormSignal.value.tags,
        country: postFormSignal.value.country || "",
        state: postFormSignal.value.state || "",
        city: postFormSignal.value.city || "",
        image: postFormSignal.value.mainPicture || "",
      };
      mutate(post);
    } else {
      alert("Please enter tags");
    }
  };

  return (
    <>
      <h1 class="sr-only">Post News Story form</h1>
      <form
        onSubmit={handleSubmit}
        class="form-control mx-auto w-full max-w-2xl p-4"
      >
        <TitleInput />
        <IngressInput />
        <div class="mb-4">
          <BlockEditor />
        </div>
        <TagsInput />
        <CountryStateCityFields signal={postFormSignal} />

        {errorMsg && <div class="alert alert-error mb-4">{errorMsg}</div>}
        <button type="submit" class="btn btn-primary w-full">
          Submit
        </button>
      </form>
    </>
  );
};

export default PostNewsPage;
