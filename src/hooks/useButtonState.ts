export function useButtonState(
  defaultText: string,
  states: {
    // wether while if triggered button should stay enabled
    enabled?: true;
    // boolean controlling flag
    flag: boolean;
    // text of the button in this condition
    text: string;
  }[]
) {
  for (const state of states) {
    if (state.flag) {
      return {
        disabled: true && !state.enabled,
        text: state.text,
      };
    }
  }
  return {
    disabled: false,
    text: defaultText,
  };
}
