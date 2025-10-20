# 🎨 shadcn/ui Integration Guide

## ✅ What's Installed

shadcn/ui is now fully integrated with these components:

- ✅ **Button** - Beautiful, accessible buttons
- ✅ **Card** - Container components
- ✅ **Input** - Form inputs
- ✅ **Label** - Form labels
- ✅ **Badge** - Status indicators
- ✅ **Tabs** - Tabbed interfaces
- ✅ **Dialog** - Modal dialogs
- ✅ **Dropdown Menu** - Context menus
- ✅ **Select** - Dropdown selects
- ✅ **Checkbox** - Checkboxes
- ✅ **Switch** - Toggle switches
- ✅ **Separator** - Dividers
- ✅ **Avatar** - User avatars

## 📁 Location

All components are in: `components/ui/`

## 🚀 How to Use

### Button Component

```tsx
import { Button } from "@/components/ui/button"

// Variants
<Button>Default</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

// Sizes
<Button size="default">Default</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>

// States
<Button disabled>Disabled</Button>
<Button loading>Loading...</Button>
```

### Card Component

```tsx
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content goes here</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

### Input & Label

```tsx
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input 
    id="email" 
    type="email" 
    placeholder="you@example.com"
  />
</div>

// With icon
<div className="relative">
  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
  <Input className="pl-10" placeholder="Email" />
</div>
```

### Badge Component

```tsx
import { Badge } from "@/components/ui/badge"

<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>

// Custom colors
<Badge className="bg-green-500">Success</Badge>
<Badge className="bg-yellow-500">Warning</Badge>
```

### Dialog Component

```tsx
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>
        Dialog description goes here
      </DialogDescription>
    </DialogHeader>
    <div className="py-4">
      {/* Dialog content */}
    </div>
    <DialogFooter>
      <Button>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

### Switch Component

```tsx
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

<div className="flex items-center space-x-2">
  <Switch id="notifications" />
  <Label htmlFor="notifications">Enable notifications</Label>
</div>
```

### Select Component

```tsx
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

<Select>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Select option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
    <SelectItem value="option3">Option 3</SelectItem>
  </SelectContent>
</Select>
```

### Tabs Component

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">
    Content for tab 1
  </TabsContent>
  <TabsContent value="tab2">
    Content for tab 2
  </TabsContent>
  <TabsContent value="tab3">
    Content for tab 3
  </TabsContent>
</Tabs>
```

### Dropdown Menu

```tsx
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open Menu</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
    <DropdownMenuItem>Logout</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

### Avatar Component

```tsx
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
```

---

## 🎯 Practical Examples for Your SaaS

### Login Form (Already Updated!)

```tsx
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Sign In</CardTitle>
  </CardHeader>
  <CardContent>
    <form>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" />
        </div>
        <Button className="w-full">Sign In</Button>
      </div>
    </form>
  </CardContent>
</Card>
```

### Pricing Cards

```tsx
<Card className={plan.popular ? "border-blue-500 ring-2 ring-blue-500" : ""}>
  <CardHeader>
    <CardTitle>{plan.name}</CardTitle>
    <CardDescription>{plan.description}</CardDescription>
  </CardHeader>
  <CardContent>
    <div className="text-4xl font-bold">${plan.price}</div>
    <ul className="space-y-2 mt-4">
      {plan.features.map(feature => (
        <li key={feature} className="flex items-center">
          <Check className="h-4 w-4 mr-2" />
          {feature}
        </li>
      ))}
    </ul>
  </CardContent>
  <CardFooter>
    <Button className="w-full">Get Started</Button>
  </CardFooter>
</Card>
```

### Settings Page with Switches

```tsx
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

<Card>
  <CardHeader>
    <CardTitle>Notifications</CardTitle>
  </CardHeader>
  <CardContent className="space-y-4">
    <div className="flex items-center justify-between">
      <div>
        <Label htmlFor="email-notifs">Email Notifications</Label>
        <p className="text-sm text-muted-foreground">
          Receive updates via email
        </p>
      </div>
      <Switch id="email-notifs" />
    </div>
    <div className="flex items-center justify-between">
      <div>
        <Label htmlFor="marketing">Marketing Emails</Label>
        <p className="text-sm text-muted-foreground">
          Receive marketing content
        </p>
      </div>
      <Switch id="marketing" />
    </div>
  </CardContent>
</Card>
```

### Status Badges

```tsx
<Badge variant="default">Active</Badge>
<Badge variant="secondary">Trial</Badge>
<Badge variant="destructive">Expired</Badge>
<Badge variant="outline">Pending</Badge>

// Custom colors for plans
<Badge className="bg-green-500">Growth Plan</Badge>
<Badge className="bg-blue-500">Starter Plan</Badge>
<Badge className="bg-purple-500">Enterprise</Badge>
```

### Confirmation Dialogs

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button variant="destructive">Delete Account</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you sure?</DialogTitle>
      <DialogDescription>
        This action cannot be undone. This will permanently delete your
        account and remove your data from our servers.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button variant="destructive">Delete Account</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

---

## 🎨 Customization

### Colors

Update `app/globals.css` for theme colors:

```css
@layer base {
  :root {
    --primary: 210 100% 50%; /* Blue */
    --secondary: 210 20% 90%;
    --destructive: 0 84% 60%; /* Red */
    --accent: 210 20% 96%;
    /* ... more variables */
  }
}
```

### Variants

Create custom variants in component files:

```tsx
const buttonVariants = cva(
  "...",
  {
    variants: {
      variant: {
        default: "...",
        // Add your custom variant
        success: "bg-green-500 text-white hover:bg-green-600",
      },
    },
  }
)
```

---

## 📦 Add More Components

Need more components? Add them easily:

```bash
# See all available components
pnpm dlx shadcn@latest add

# Add specific components
pnpm dlx shadcn@latest add toast
pnpm dlx shadcn@latest add popover
pnpm dlx shadcn@latest add alert
pnpm dlx shadcn@latest add skeleton
pnpm dlx shadcn@latest add table
pnpm dlx shadcn@latest add form
```

**Popular additions:**
- `toast` - Notifications
- `alert` - Alert messages
- `skeleton` - Loading states
- `table` - Data tables
- `form` - Form handling with react-hook-form
- `sheet` - Side panels
- `tooltip` - Tooltips
- `accordion` - Collapsible content
- `calendar` - Date picker
- `command` - Command palette (⌘K)

---

## 🎯 Next Steps

1. **Update existing components** - Replace custom components with shadcn
2. **Add toast notifications** - For success/error messages
3. **Use form component** - Better form handling
4. **Add data tables** - For dashboard analytics
5. **Implement command palette** - For power users (⌘K)

---

## 📚 Resources

- **shadcn/ui Docs**: https://ui.shadcn.com
- **Component Examples**: https://ui.shadcn.com/examples
- **Themes**: https://ui.shadcn.com/themes
- **Radix UI Docs**: https://www.radix-ui.com/primitives/docs/overview/introduction

---

## 💡 Pro Tips

1. **Copy & Customize** - shadcn components are yours to modify
2. **Accessibility Built-in** - All components are WCAG compliant
3. **TypeScript First** - Full type safety
4. **No Runtime CSS** - Uses Tailwind, no extra bundle size
5. **Composable** - Build complex UIs from simple pieces

---

**Your SaaS now has enterprise-grade UI components! 🎨✨**

Use them to build beautiful, accessible, and user-friendly interfaces!

