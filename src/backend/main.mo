import Types "types/contact";
import List "mo:core/List";
import ContactMixin "mixins/contact-api";

actor {
  let enquiries = List.empty<Types.Enquiry>();

  include ContactMixin(enquiries);
};
