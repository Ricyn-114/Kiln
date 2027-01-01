import type { RegistryItem } from "./types";

export type ControlValues = Record<string, unknown>;

/** Share the same example between the detail page, ZIP and generated registry. */
export function exampleFor(item: RegistryItem, values: ControlValues = {}, lang: "zh" | "en" = "zh"): string {
  const component = item.exports?.[0];
  if (!component || !["ui", "motion", "block", "background"].includes(item.kind)) return item.usage ?? "";
  const dir = item.kind === "background" ? "backgrounds" : item.kind === "block" ? "blocks" : item.kind;
  const props = (item.controls ?? []).filter(c => item.name !== "button" || c.name !== "label").map(control => {
    const value = values[control.name] ?? control.default;
    const literal = JSON.stringify(value);
    return ` ${control.name}={${literal}}`;
  }).join("");
  const code = (names: string, jsx: string, setup = "") => {
    const imports = [
      ...(setup ? ['import * as React from "react";'] : []),
      `import { ${names} } from "@/components/${dir}/${item.name}";`,
    ];
    return [
      '"use client";', "", ...imports, "",
      "export default function Example() {",
      ...(setup ? setup.split("\n").map(s => "  " + s) : []),
      "  return (", ...jsx.split("\n").map(s => "    " + s), "  );", "}", "",
    ].join("\n");
  };
  const word = (zh: string, en: string) => lang === "zh" ? zh : en;

  if (item.showcase) {
    const attr = item.exampleProps ? " " + item.exampleProps : "";
    return code(component, `<${component}${attr}${props} lang="${lang}" />`);
  }
  if (item.kind === "block") return code(component, `<${component} lang="${lang}" />`);
  if (item.kind === "background") {
    return code(component, `<div className="relative isolate min-h-96 w-full overflow-hidden bg-bg">
  <${component}${props} />
</div>`);
  }
  const simple = (jsx: string, state = "") => code(component, jsx, state);
  const state = (initial = "false") => `const [value, setValue] = React.useState(${initial});`;
  const save = word("已保存", "Saved");
  const project = word("摄影笔记", "Photo journal");
  const more = word("更多", "More");
  switch (item.name) {
    case "button": return simple(`<Button${props}>{${JSON.stringify(values.label ?? item.controls?.find(c=>c.name==="label")?.default ?? "Continue")}}</Button>`);
    case "input": return simple(`<Input${props} aria-label="Title" placeholder="${project}" />`);
    case "select": return code("Select, SelectTrigger, SelectValue, SelectContent, SelectItem", `<Select defaultValue="paper">
  <SelectTrigger aria-label="Theme"><SelectValue /></SelectTrigger>
  <SelectContent>
    <SelectItem value="paper">Paper</SelectItem>
    <SelectItem value="graphite">Graphite</SelectItem>
  </SelectContent>
</Select>`);
    case "combobox": return simple(`<Combobox${props}
  options={[{ value: "hz", label: "Hangzhou" }, { value: "cd", label: "Chengdu" }]}
  placeholder="${word("选择城市","Choose a city")}"
/>`);
    case "switch": return simple(`<Switch${props} defaultChecked aria-label="${word("自动保存","Auto save")}" />`);
    case "checkbox": return simple(`<label className="flex items-center gap-2">
  <Checkbox defaultChecked /> ${word("记住偏好","Remember preferences")}
</label>`);
    case "slider": return simple(`<Slider${props} aria-label="Volume" defaultValue={[40]} max={100} />`);
    case "label": return code("Field",`<Field label="${word("项目名称","Project name")}" required>
  <input name="project" required className="edge border-border rounded-md p-2" />
</Field>`);
    case "card": return code("Card, CardHeader, CardTitle, CardContent",`<Card${props}>
  <CardHeader><CardTitle>${project}</CardTitle></CardHeader>
  <CardContent>${word("四张在山顶拍的照片。","Four pictures from the summit.")}</CardContent>
</Card>`);
    case "badge": return simple(`<Badge${props}>${save}</Badge>`);
    case "avatar": return simple(`<Avatar${props} alt="Iris Chen" />`);
    case "separator": return simple(`<Separator label="${word("或","or")}" />`);
    case "kbd": return simple('<span><Kbd>Ctrl</Kbd> + <Kbd>K</Kbd></span>');
    case "table": return code("Table, TableHeader, TableBody, TableRow, TableHead, TableCell",`<Table>
  <TableHeader>
    <TableRow><TableHead>File</TableHead><TableHead>Size</TableHead></TableRow>
  </TableHeader>
  <TableBody>
    <TableRow><TableCell>Lake.webp</TableCell><TableCell>128 KB</TableCell></TableRow>
    <TableRow><TableCell>Peak.webp</TableCell><TableCell>260 KB</TableCell></TableRow>
  </TableBody>
</Table>`);
    case "empty-state": return code("EmptyState, EmptyStateTitle, EmptyStateDescription",`<EmptyState${props}>
  <EmptyStateTitle>${word("还没有作品", "No work yet")}</EmptyStateTitle>
  <EmptyStateDescription>${word("在这里添加你的第一张照片。","Add your first photo here.")}</EmptyStateDescription>
</EmptyState>`);
    case "alert": return simple(`<Alert${props} title="${save}">${project}</Alert>`);
    case "progress": return simple(`<Progress${props} />`);
    case "skeleton": return simple(`<Skeleton${props} className="h-5 w-48" />`);
    case "spinner": return simple(`<Spinner${props} />`);
    case "toast": return code("Toaster, toast",`<>
  <Toaster />
  <button onClick={() => toast({ title: "${save}", tone: "success" })}>Toast</button>
</>`);
    case "tabs": return code("Tabs, TabsList, TabsTrigger, TabsContent", `<Tabs${props} defaultValue="notes">
  <TabsList>
    <TabsTrigger value="notes">Notes</TabsTrigger>
    <TabsTrigger value="photos">Photos</TabsTrigger>
  </TabsList>
  <TabsContent value="notes">${project}</TabsContent>
  <TabsContent value="photos">Dolomites, Italy</TabsContent>
</Tabs>`);
    case "accordion": return code("Accordion, AccordionItem, AccordionTrigger, AccordionContent", `<Accordion type="single" collapsible>
  <AccordionItem value="one">
    <AccordionTrigger>${project}</AccordionTrigger>
    <AccordionContent>Dolomites, Italy</AccordionContent>
  </AccordionItem>
</Accordion>`);
    case "breadcrumb": return simple(`<Breadcrumb items={[{ label: "Home", href: "/" }, { label: "${project}" }]} />`);
    case "pagination": return simple(`<Pagination${props} page={value} onPageChange={setValue} />`, state("1"));
    case "sidebar": return code("Sidebar, SidebarHeader, SidebarGroup, SidebarItem",`<Sidebar>
  <SidebarHeader>${project}</SidebarHeader>
  <SidebarGroup label="Album">
    {["Alps", "Braies"].map((name, i) =>
      <SidebarItem key={name} label={name} active={value === i} onClick={() => setValue(i)} />
    )}
  </SidebarGroup>
</Sidebar>`, state("0"));
    case "dialog": return code("Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription",`<Dialog>
  <DialogTrigger>${more}</DialogTrigger>
  <DialogContent>
    <DialogTitle>${project}</DialogTitle>
    <DialogDescription>Dolomites, Italy</DialogDescription>
  </DialogContent>
</Dialog>`);
    case "alert-dialog": return code("AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogCancel, AlertDialogAction",`<AlertDialog>
  <AlertDialogTrigger>{value ? "${save}" : "Save"}</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>Save changes?</AlertDialogTitle>
    <AlertDialogDescription>Update this draft.</AlertDialogDescription>
    <AlertDialogCancel>Cancel</AlertDialogCancel>
    <AlertDialogAction onClick={() => setValue(true)}>Save</AlertDialogAction>
  </AlertDialogContent>
</AlertDialog>`,state());
    case "sheet": return code("Sheet, SheetTrigger, SheetContent, SheetTitle, SheetDescription",`<Sheet>
  <SheetTrigger>${more}</SheetTrigger>
  <SheetContent${props}>
    <SheetTitle>${project}</SheetTitle>
    <SheetDescription>Dolomites, Italy</SheetDescription>
  </SheetContent>
</Sheet>`);
    case "popover": return code("Popover, PopoverTrigger, PopoverContent",`<Popover>
  <PopoverTrigger>${more}</PopoverTrigger>
  <PopoverContent>${project}</PopoverContent>
</Popover>`);
    case "tooltip": return code("TooltipProvider, Tooltip, TooltipTrigger, TooltipContent",`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger>${more}</TooltipTrigger>
    <TooltipContent>${project}</TooltipContent>
  </Tooltip>
</TooltipProvider>`);
    case "dropdown-menu": return code("DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem",`<DropdownMenu>
  <DropdownMenuTrigger>{value}</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem onSelect={() => setValue("Name")}>Name</DropdownMenuItem>
    <DropdownMenuItem onSelect={() => setValue("Date")}>Date</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,state('"Name"'));
    case "context-menu": return code("ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem",`<ContextMenu>
  <ContextMenuTrigger>{value ? "★" : "☆"} ${project}</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem onSelect={() => setValue(!value)}>Toggle star</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,state());
    case "command-palette": return code("Command, CommandInput, CommandList, CommandGroup, CommandItem, CommandEmpty",`<Command>
  <CommandInput placeholder="Find a city" />
  <CommandList>
    <CommandEmpty>No matches</CommandEmpty>
    <CommandGroup heading={value}>
      {["Hangzhou", "Chengdu"].map(city =>
        <CommandItem key={city} onSelect={() => setValue(city)}>{city}</CommandItem>
      )}
    </CommandGroup>
  </CommandList>
</Command>`,state('"Cities"'));
    case "fade-in": return simple(`<FadeIn${props}>${project}</FadeIn>`);
    case "stagger-list": return code("StaggerList, StaggerItem",`<StaggerList${props}>
  {["Cover", "Index", "Appendix"].map(name => <StaggerItem key={name}>{name}</StaggerItem>)}
</StaggerList>`);
    case "magnetic": return simple(`<Magnetic${props}><button onClick={() => setValue(!value)}>{value ? "★" : "☆"}</button></Magnetic>`,state());
    case "tilt-card": return simple(`<TiltCard${props} className="w-64 p-8">${project}</TiltCard>`);
    case "spotlight-card": return simple(`<SpotlightCard${props} className="w-64 p-8">${project}</SpotlightCard>`);
    case "spring-press": return simple(`<SpringPress${props}>
  <button onClick={() => setValue(!value)}>{value ? "${save}" : "Save"}</button>
</SpringPress>`,state());
    case "expandable": return simple(`<Expandable title="${project}">Dolomites, Italy</Expandable>`);
    case "layout-tabs": return simple(`<LayoutTabs${props}
  value={value} onChange={setValue}
  items={[{ id: "one", label: "Notes" }, { id: "two", label: "Photos" }]}
/>`,state('"one"'));
    case "number-ticker": return simple(`<NumberTicker${props} />`);
    case "text-reveal": return simple(`<TextReveal text="A walk in the mountains"${props} />`);
    case "text-scramble": return simple(`<TextScramble${props} />`);
    case "marquee": return simple(`<Marquee${props}>
  {["Hangzhou", "Chengdu", "Kunming", "Wuhan"].map(city => <span key={city}>{city}</span>)}
</Marquee>`);
    case "scroll-progress": return simple(`<div>
  <ScrollProgress container={pane} />
  <div ref={pane} className="h-40 overflow-y-auto">
    {Array.from({ length: 30 }, (_, i) => <p key={i}>Day {i + 1}</p>)}
  </div>
</div>`, "const pane = React.useRef<HTMLDivElement>(null);");
    case "page-transition": return simple(`<div>
  <button onClick={() => setValue(!value)}>Next</button>
  <PageTransition${props} pageKey={Number(value)}>
    {value ? "Notes" : "Photos"}
  </PageTransition>
</div>`,state());
    case "draggable-list": return simple(`<DraggableList items={value} onReorder={setValue} />`,state('[{ id: "1", label: "Cover" }, { id: "2", label: "Index" }]'));
    case "dock": return simple(`<div>
  <p>{value}</p>
  <Dock${props} items={["Inbox", "Photos", "Library"].map(label => ({
    id: label, label, icon: <b>{label[0]}</b>, onClick: () => setValue(label),
  }))} />
</div>`,state('"Inbox"'));
    default: return item.usage ?? "";
  }
}
