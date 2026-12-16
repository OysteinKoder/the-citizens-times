import { computed } from "@preact/signals";
import { userFormSettings, saveInLocalS } from "../../state/globalState";

const MAX_NAME = 30;
const SHOW_COUNTER_AT = 20;

export default function FirstNameField() {
  const charLength = computed(
    () => userFormSettings.value.first_name?.length || 0,
  );
  const showCounter = computed(() => charLength.value >= SHOW_COUNTER_AT);
  const isNearLimit = computed(() => charLength.value > MAX_NAME * 0.9);

  return (
    <>
      <label class="label" for="first_name">
        <span class="label-text">First name</span>
      </label>
      <input
        required
        id="first_name"
        type="text"
        class="input input-bordered mb-2 w-full text-center"
        value={userFormSettings.value.first_name}
        onInput={(e) => {
          const value = (e.target as HTMLInputElement).value;

          if (value.length <= MAX_NAME) {
            userFormSettings.value = {
              ...userFormSettings.value,
              first_name: value,
            };
            saveInLocalS("userFormSettings", userFormSettings.value);
          }
        }}
        maxLength={MAX_NAME}
      />

      {showCounter.value && (
        <div class="animate-in slide-in-from-bottom mb-4 flex justify-end text-sm duration-200">
          <span
            class={
              isNearLimit.value ? "text-warning font-medium" : "text-success"
            }
          >
            {charLength.value} / {MAX_NAME}
          </span>
        </div>
      )}
    </>
  );
}
