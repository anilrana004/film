import Types "../types/contact";
import List "mo:core/List";
import Time "mo:core/Time";

module {
  public type Enquiry = Types.Enquiry;

  public func submit(
    enquiries : List.List<Enquiry>,
    nextId : Nat,
    name : Text,
    email : Text,
    phone : Text,
    service : Text,
    projectDate : Text,
    budget : Text,
    description : Text,
  ) : Enquiry {
    let enquiry : Enquiry = {
      id = nextId;
      name;
      email;
      phone;
      service;
      projectDate;
      budget;
      projectDescription = description;
      createdAt = Time.now();
    };
    enquiries.add(enquiry);
    enquiry;
  };

  public func getAll(enquiries : List.List<Enquiry>) : [Enquiry] {
    enquiries.toArray();
  };

  public func count(enquiries : List.List<Enquiry>) : Nat {
    enquiries.size();
  };
};
