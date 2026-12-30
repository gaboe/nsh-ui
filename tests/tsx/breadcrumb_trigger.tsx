// `BreadcrumbLink` as the `trigger` of overlays from TSX: a menu's that goes
// nowhere itself, and a popover's with an `href` of its own.
import { mount, signal, Text, View, type ViewRef } from "nsh";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  Button,
  DropdownMenu,
  DropdownMenuItem,
  Icon,
  Popover,
} from "nsh-ui";

function App() {
  const log = signal("log");
  const note = (what: string) => log.set(`${log()} ${what}`);
  const link = signal<ViewRef | null>(null);
  return (
    <View style={{ paddingTop: 40, paddingLeft: 40, gap: 40, alignItems: "flex-start" }}>
      <Text>{log()}</Text>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink testID="plain" href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <DropdownMenu
              onOpenChange={(e) => note(`${e.open}:${e.reason}`)}
              trigger={
                <BreadcrumbLink ref={(r: ViewRef) => link.set(r)} testID="menu" onPress={() => note("press")}>
                  Components
                  <Icon name="chevron-down" />
                </BreadcrumbLink>
              }
            >
              <DropdownMenuItem>Themes</DropdownMenuItem>
            </DropdownMenu>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <Popover
              onOpenChange={(e) => note(`${e.open}:${e.reason}`)}
              trigger={
                <BreadcrumbLink testID="goes" href="/docs" onOpen={(e) => note(`open:${e.href}`)} onPress={() => note("press")}>
                  Docs
                </BreadcrumbLink>
              }
            >
              <Text>About the docs</Text>
              <BreadcrumbLink testID="inside">Inside</BreadcrumbLink>
            </Popover>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <Button testID="focus" onPress={() => link()?.focus()}>Focus</Button>
    </View>
  );
}

mount(App);
