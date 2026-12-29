export const ENQUIRY_EVENT = "formstate:enquiry";
export interface EnquiryPreset { program?: string; plan?: string }

/** Lets any enquiry link pre-select the matching form fields. */
export const presetEnquiry = (detail: EnquiryPreset) =>
  window.dispatchEvent(new CustomEvent<EnquiryPreset>(ENQUIRY_EVENT, { detail }));
