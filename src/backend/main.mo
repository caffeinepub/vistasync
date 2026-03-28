import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Order "mo:core/Order";

actor {
  type DemoRequest = {
    id : Text;
    name : Text;
    email : Text;
    phone : Text;
    organization : Text;
    timestamp : Time.Time;
  };

  type ContactSubmission = {
    id : Text;
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module DemoRequest {
    public func compare(a : DemoRequest, b : DemoRequest) : Order.Order {
      Text.compare(a.id, b.id);
    };
  };

  let demoRequests = Map.empty<Text, DemoRequest>();
  let contactSubmissions = Map.empty<Text, ContactSubmission>();

  public shared ({ caller }) func submitDemoRequest(name : Text, email : Text, phone : Text, organization : Text) : async Text {
    if (name.size() == 0 or email.size() == 0) {
      Runtime.trap("Name and email must not be empty.");
    };

    let id = name.concat(email).concat(phone).concat(organization).concat(Time.now().toText());
    let demoRequest : DemoRequest = {
      id;
      name;
      email;
      phone;
      organization;
      timestamp = Time.now();
    };

    demoRequests.add(id, demoRequest);
    id;
  };

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, message : Text) : async Text {
    if (name.size() == 0 or email.size() == 0) {
      Runtime.trap("Name and email must not be empty.");
    };

    let id = name.concat(email).concat(message).concat(Time.now().toText());
    let contactSubmission : ContactSubmission = {
      id;
      name;
      email;
      message;
      timestamp = Time.now();
    };

    contactSubmissions.add(id, contactSubmission);
    id;
  };

  public query ({ caller }) func getAllDemoRequests() : async [DemoRequest] {
    demoRequests.values().toArray().sort();
  };
};
