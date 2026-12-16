import { userFormSettings, saveInLocalS } from "../../state/globalState";

export default function BirthDateField() {
  return (
    <>
      <label for="birth_date" class="label">
        <span class="label-text">Birthday</span>
      </label>
      <input
        required
        id="birth_date"
        type="date"
        class="input input-bordered mb-4 w-full text-center"
        value={userFormSettings.value.birth_date ?? ""}
        onInput={(e) => {
          userFormSettings.value.birth_date = (
            e.target as HTMLInputElement
          ).value;
          saveInLocalS("userFormSettings", userFormSettings.value);
        }}
      />
    </>
  );
}
