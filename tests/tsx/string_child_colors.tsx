// The color of the words of a `Progress` and a `Pagination`: on the page,
// with the app's own color, in a card and in scopes.
import { mount, Text, View } from "nsh";
import { Card, CardContent, Icon, Pagination, Progress, ThemeScope } from "nsh-ui";

function App() {
  return (
    <View style={{ flexDirection: "row" }}>
      <View style={{ width: 400 }}>
        <Progress value={66}>Bar plain</Progress>
        <Progress value={66}>
          <Text>Bar in a Text</Text>
        </Progress>
        <Progress value={66} class="text-[#e11d48]">Bar by class</Progress>
        <Progress value={66} style={{ color: "#e11d48" }}>Bar by style</Progress>
        <Progress value={66}>
          <Text class="text-[#e11d48]">Bar by its Text</Text>
        </Progress>
        <Progress value={66} class="text-[#e11d48]">
          <Icon testID="bar-icon" name="check" />
        </Progress>

        <Pagination compact page={3} totalPages={12}>Pages plain</Pagination>
        <Pagination compact page={3} totalPages={12}>
          <Text>Pages in a Text</Text>
        </Pagination>
        <Pagination compact page={3} totalPages={12} class="text-[#e11d48]">Pages by class</Pagination>
        <Pagination compact page={3} totalPages={12} style={{ color: "#e11d48" }}>Pages by style</Pagination>
        <Pagination compact page={3} totalPages={12}>
          <Text class="text-[#e11d48]">Pages by their Text</Text>
        </Pagination>
        <Pagination compact page={3} totalPages={12}>
          <Icon testID="pages-icon" name="check" />
        </Pagination>
      </View>

      <View style={{ width: 400 }}>
        <ThemeScope tokens={{ "card-foreground": "#2563eb" }}>
          <Card>
            <CardContent>
              <Progress value={66}>Bar in a card</Progress>
              <Pagination compact page={3} totalPages={12}>Pages in a card</Pagination>
            </CardContent>
          </Card>
        </ThemeScope>

        <ThemeScope appearance="dark" tokens={{ foreground: { light: "#7c3aed", dark: "#16a34a" } }}>
          <Progress value={66}>Bar in a scope</Progress>
          <Pagination compact page={3} totalPages={12}>Pages in a scope</Pagination>
          <ThemeScope appearance="light">
            <Progress value={66}>Bar in the inner scope</Progress>
            <Pagination compact page={3} totalPages={12}>Pages in the inner scope</Pagination>
          </ThemeScope>
        </ThemeScope>
      </View>
    </View>
  );
}

mount(App);
