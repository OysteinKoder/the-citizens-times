import { postFormSignal } from "../../state/globalState";

const ImageUrlInput = () => {
  return (
    <>
      <label for="mainPicture" class="label">
        <span class="label-text">Img url</span>
      </label>
      <input
        type="text"
        id="mainPicture"
        onInput={(e) => {
          postFormSignal.value.mainPicture = (
            e.target as HTMLInputElement
          ).value;
        }}
        value={postFormSignal.value.mainPicture}
        class="file-input w-full text-center"
        placeholder="Paste image url"
        required
      />
      <div class="mt-2 mb-4 text-center text-xs text-gray-400">
        <span>Only image URLs from </span>
        <div class="mt-1 mb-1 flex justify-center gap-2 text-xs">
          <a
            href="https://unsplash.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="link link-hover text-gray-500"
          >
            Unsplash
          </a>
          <span>|</span>
          <a
            href="https://www.pexels.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="link link-hover text-gray-500"
          >
            Pexels
          </a>
          <span>|</span>
          <a
            href="https://pixabay.com/"
            target="_blank"
            rel="noopener noreferrer"
            class="link link-hover text-gray-500"
          >
            Pixabay
          </a>
        </div>
        <span> are allowed at the moment.</span>
      </div>
    </>
  );
};

export default ImageUrlInput;
