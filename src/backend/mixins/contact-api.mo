import Types "../types/contact";
import ContactLib "../lib/contact";
import List "mo:core/List";

mixin (enquiries : List.List<Types.Enquiry>) {
  public func submitEnquiry(
    name : Text,
    email : Text,
    phone : Text,
    service : Text,
    projectDate : Text,
    budget : Text,
    description : Text,
  ) : async Nat {
    let nextId = enquiries.size();
    let enquiry = ContactLib.submit(
      enquiries,
      nextId,
      name,
      email,
      phone,
      service,
      projectDate,
      budget,
      description,
    );
    enquiry.id;
  };

  public query func getEnquiries() : async [Types.Enquiry] {
    ContactLib.getAll(enquiries);
  };

  public query func getEnquiryCount() : async Nat {
    ContactLib.count(enquiries);
  };
};
