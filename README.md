# Laboratory 7: React Native (Expo) Input and Interaction Components

## Run

```
npm install
npx expo start
```

## Answers

**Q1. What is the difference between Button and Pressable? When would you choose Pressable?**

Button is a ready-made button that follows the platform's style, and you can only customize it a little, such as its title and color. Pressable is a wrapper that detects touches, so you design its content and style yourself, and its style can change while it is pressed. I would choose Pressable when I need a custom look or visual feedback while the user holds the button.

**Q2. When would you use FlatList instead of ScrollView?**

I would use FlatList for long or growing lists of similar items because it renders mainly the items near the screen, which saves memory and improves performance. ScrollView renders all of its children at once, so it is better for a small amount of content with a fixed size.

**Q3. Why does TextInput use onChangeText instead of onChange with event.target.value?**

React Native uses native components instead of HTML elements, so there is no DOM `event.target.value`. `onChangeText` passes the new text directly as a string, so it can be given straight to the state setter, as in `onChangeText={setName}`. TextInput also has an `onChange` event, where the text is in `event.nativeEvent.text`.
