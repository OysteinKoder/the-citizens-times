import { postFormSignal } from "../state/globalState";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "../supa-base-client";
import { useState } from "preact/hooks";
import TitleInput from "./postNewsPage/TitleInput";
import IngressInput from "./postNewsPage/IngressInput";
import TextInput from "./postNewsPage/TextInput";
import TagsInput from "./postNewsPage/TagsInput";
import ImageUrlInput from "./postNewsPage/ImageUrlInput";
import CountryStateCityFields from "../components/CountryStateCityFields";

interface PostInput {
  title: string;
  ingress: string;
  main_text: string;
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
        text: "",
        mainPicture: "",
        tags: [],
        country: "USA",
        state: "",
        city: "",
      };
    },
  });

  const isValidImageUrl = (url: string): boolean => {
    return (
      // Unsplash
      /^https?:\/\/(images\.unsplash\.com|plus\.unsplash\.com)\/.+[?&]w=\d/.test(
        url,
      ) ||
      /^https?:\/\/(images\.unsplash\.com|plus\.unsplash\.com)\/.+\.(jpe?g|png|webp|gif)/i.test(
        url,
      ) ||
      // Pexels (direct image file only, not the photo page)
      /^https?:\/\/images\.pexels\.com\/photos\/\d+\/pexels-photo-\d+\.(jpe?g|png|webp|gif)/i.test(
        url,
      ) ||
      // Pixabay
      /^https?:\/\/cdn\.pixabay\.com\/.+\/.+\.(jpe?g|png|gif|webp|svg)/i.test(
        url,
      )
    );
  };

  const handleSubmit = (e: Event) => {
    if (postFormSignal.value.tags.length > 0) {
      e.preventDefault();
      if (
        postFormSignal.value.mainPicture &&
        !isValidImageUrl(postFormSignal.value.mainPicture)
      ) {
        setErrorMsg(
          "Image URL must be a direct image link from Unsplash, Pexels (images.pexels.com), or Pixabay (cdn.pixabay.com).",
        );
        return;
      }
      const post: PostInput = {
        title: postFormSignal.value.title || "",
        ingress: postFormSignal.value.ingress || "",
        main_text: postFormSignal.value.text || "",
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
        <TextInput />
        <TagsInput />
        <CountryStateCityFields signal={postFormSignal} />
        <ImageUrlInput />

        {errorMsg && <div class="alert alert-error mb-4">{errorMsg}</div>}
        <button type="submit" class="btn btn-primary w-full">
          Submit
        </button>
      </form>
    </>
  );
};

export default PostNewsPage;
