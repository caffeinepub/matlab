import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Array "mo:core/Array";

actor {
  let dictionary = Map.empty<Text, Text>();

  func initializeDictionary() {
    dictionary.add("Hello", "नमस्ते");
    dictionary.add("Water", "पानी");
    dictionary.add("Fire", "आग");
    dictionary.add("Earth", "पृथ्वी");
    dictionary.add("Sky", "आकाश");
    dictionary.add("Food", "भोजन");
    dictionary.add("Friend", "मित्र");
    dictionary.add("Love", "प्रेम");
    dictionary.add("Family", "परिवार");
    dictionary.add("Home", "घर");
  };

  system func postupgrade() {
    initializeDictionary();
  };

  func textCompareIgnoreCase(a : Text, b : Text) : Order.Order {
    Text.compare(a.toLower(), b.toLower());
  };

  public query ({ caller }) func searchWord(word : Text) : async ?Text {
    dictionary.get(word.toLower());
  };

  public query ({ caller }) func getPartialMatches(prefix : Text) : async [Text] {
    let entries = dictionary.entries();
    let matches = entries.filter(
      func((key, _)) {
        key.toLower().startsWith(#text(prefix.toLower()));
      }
    ).map(func((key, _)) { key });

    matches.toArray().sort(textCompareIgnoreCase);
  };
};
