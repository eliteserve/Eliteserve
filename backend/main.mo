import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Nat32 "mo:core/Nat32";
import Int "mo:core/Int";
import Time "mo:core/Time";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // State for B2B and B2C registrations
  type ContactEnquiry = {
    id : Nat;
    fullName : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Time.Time;
  };

  type Registration = {
    id : Nat;
    fullName : Text;
    dateOfBirth : Text;
    phoneNumber : Text;
    emailAddress : Text;
    occupation : Text;
    salary : Text;
    timestamp : Time.Time;
    submittedBy : Principal;
  };

  // Content model for site sections
  type SiteContent = {
    heroText : Text;
    aboutText : Text;
    serviceDescriptions : [Text];
    pricingNotes : Text;
    contactDetails : Text;
    socialLinks : [Text];
  };

  // User profile type
  public type UserProfile = {
    name : Text;
    email : Text;
  };

  // State initialization
  let contactEnquiries = Map.empty<Nat, ContactEnquiry>();
  let registrations = Map.empty<Nat, Registration>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextContactId = 1;
  var nextRegistrationId = 1;
  var siteContent : SiteContent = {
    heroText = "Welcome to our site!";
    aboutText = "About us content";
    serviceDescriptions = [];
    pricingNotes = "Pricing information";
    contactDetails = "Contact us at example@example.com";
    socialLinks = [];
  };

  module ContactEnquiry {
    public func compare(b1 : ContactEnquiry, b2 : ContactEnquiry) : Order.Order {
      Int.compare(
        b1.timestamp + 9223372036854775808 : Int,
        b2.timestamp + 9223372036854775808 : Int,
      );
    };
  };

  module Registration {
    public func compare(b1 : Registration, b2 : Registration) : Order.Order {
      Int.compare(
        b1.timestamp + 9223372036854775808 : Int,
        b2.timestamp + 9223372036854775808 : Int,
      );
    };
  };

  // Initialize access control and authentication system
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Submission methods (public - no access control, guests allowed)
  public shared ({ caller }) func submitContactEnquiry(fullName : Text, email : Text, phone : Text, message : Text) : async () {
    let enquiry : ContactEnquiry = {
      id = nextContactId;
      fullName;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    contactEnquiries.add(nextContactId, enquiry);
    nextContactId += 1;
  };

  public shared ({ caller }) func submitRegistration(fullName : Text, dateOfBirth : Text, phoneNumber : Text, emailAddress : Text, occupation : Text, salary : Text) : async () {
    let registration : Registration = {
      id = nextRegistrationId;
      fullName;
      dateOfBirth;
      phoneNumber;
      emailAddress;
      occupation;
      salary;
      timestamp = Time.now();
      submittedBy = caller;
    };
    registrations.add(nextRegistrationId, registration);
    nextRegistrationId += 1;
  };

  // User dashboard - view own registrations
  public query ({ caller }) func getMyRegistrations() : async [Registration] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view their registrations");
    };
    let allRegistrations = registrations.values().toArray();
    let myRegistrations = allRegistrations.filter(
      func(reg : Registration) : Bool { reg.submittedBy == caller },
    );
    myRegistrations.sort();
  };

  // Admin methods - view all enquiries and registrations
  public query ({ caller }) func getAllContactEnquiries() : async [ContactEnquiry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all contact enquiries");
    };
    let valuesArray = contactEnquiries.values().toArray();
    valuesArray.sort();
  };

  public query ({ caller }) func getAllRegistrations() : async [Registration] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all registrations");
    };
    let valuesArray = registrations.values().toArray();
    valuesArray.sort();
  };

  public shared ({ caller }) func updateSiteContent(content : SiteContent) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update site content");
    };
    siteContent := content;
  };

  // Public queries (no authorization needed)
  public query ({ caller }) func getSiteContent() : async SiteContent {
    siteContent;
  };
};
