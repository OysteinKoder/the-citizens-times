import { createReactBlockSpec } from "@blocknote/react";
import { useState } from "preact/hooks";
import { CountryStateCitySelects } from "../../components/CountryStateCityFields";

// Physical BlockNote replacements for the removed form fields. BlockEditor
// seeds them at the top of every story; contentMeta extracts them at submit.
// BlockNote prop schemas only allow primitives, so tags are stored
// comma-joined (commas are stripped from tag input).
const MAX_INGRESS = 250;
const MAX_TAGS = 8;

const blockClass = "rounded-lg border border-base-300 bg-base-200 p-3 my-2";

export const ingressBlock = createReactBlockSpec(
  {
    type: "ingress",
    propSchema: { text: { default: "" } },
    content: "none",
  },
  {
    render: ({ block, editor }) => {
      const text = (block.props as { text: string }).text ?? "";
      return (
        <div class={blockClass}>
          <div class="label py-1">
            <span class="label-text">Ingress (lead summary)</span>
          </div>
          <textarea
            class="textarea textarea-bordered w-full"
            value={text}
            maxLength={MAX_INGRESS}
            placeholder="One or two sentences summarizing the story..."
            onInput={(e) =>
              editor.updateBlock(block.id, {
                props: { text: (e.target as HTMLTextAreaElement).value },
              })
            }
          />
        </div>
      );
    },
  },
)();

export const tagsBlock = createReactBlockSpec(
  {
    type: "postTags",
    propSchema: { tags: { default: "" } },
    content: "none",
  },
  {
    render: ({ block, editor }) => {
      const tags = ((block.props as { tags: string }).tags ?? "")
        .split(",")
        .filter(Boolean);
      const [draft, setDraft] = useState("");

      const setTags = (next: string[]) =>
        editor.updateBlock(block.id, { props: { tags: next.join(",") } });

      const addTag = () => {
        const value = draft.trim().replace(/,/g, "");
        if (value && tags.length < MAX_TAGS && !tags.includes(value)) {
          setTags([...tags, value]);
        }
        setDraft("");
      };

      return (
        <div class={blockClass}>
          <div class="label py-1">
            <span class="label-text">Tags</span>
            <span class="label-text-alt">
              {tags.length} / {MAX_TAGS}
            </span>
          </div>
          <div class="mb-2 flex flex-wrap gap-2">
            {tags.map((tag: string, index: number) => (
              <span
                key={index}
                class="badge badge-primary flex items-center gap-1 px-2 py-1 text-xs"
              >
                {tag}
                <button
                  type="button"
                  onClick={() =>
                    setTags(tags.filter((_: string, i: number) => i !== index))
                  }
                  class="hover:text-error ml-1 text-xs font-bold"
                  aria-label="Remove tag"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
          <input
            type="text"
            class="input input-bordered input-sm w-full"
            placeholder="Add a tag and press Enter"
            value={draft}
            disabled={tags.length >= MAX_TAGS}
            onInput={(e) => setDraft((e.target as HTMLInputElement).value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addTag();
              }
            }}
          />
        </div>
      );
    },
  },
)();

export const locationBlock = createReactBlockSpec(
  {
    type: "postLocation",
    propSchema: {
      country: { default: "" },
      state: { default: "" },
      city: { default: "" },
    },
    content: "none",
  },
  {
    render: ({ block, editor }) => {
      const props = block.props as {
        country: string;
        state: string;
        city: string;
      };
      return (
        <div class={blockClass}>
          <div class="label py-1">
            <span class="label-text">Location</span>
          </div>
          <CountryStateCitySelects
            country={props.country}
            state={props.state}
            city={props.city}
            onChange={(updates) =>
              editor.updateBlock(block.id, { props: updates })
            }
          />
        </div>
      );
    },
  },
)();

// Block types that carry form data; they are stripped from the saved story.
export const META_BLOCK_TYPES = ["ingress", "postTags", "postLocation"];
