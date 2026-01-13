'use client';

import React, { useState } from 'react';
import {
  Home, BarChart3, FolderKanban, CheckSquare, FileText,
  Users, HelpCircle, Settings, Menu, X,
  Download, ChevronDown, Plus, User, Mail, Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import featureImg from '../public/img/featureImg.png'

// Type Definitions
interface NavItem {
  icon: React.ElementType;
  label: string;
  badge?: string;
  href: string;
}

interface Role {
  id: number;
  name: string;
  type: 'DEFAULT' | 'CUSTOM';
  dateCreated: string;
  status: 'Active' | 'Inactive';
  users: string[];
  extraCount: number;
}

interface ActiveRole {
  name: string;
  lastActive: string;
  isDefault: boolean;
}

const SettingsRolesPage: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  const navItems: NavItem[] = [
    { icon: Home, label: 'Home', href: '/' },
    { icon: BarChart3, label: 'Dashboard', badge: '10', href: '/dashboard' },
    { icon: FolderKanban, label: 'Projects', href: '/projects' },
    { icon: CheckSquare, label: 'Tasks', href: '/tasks' },
    { icon: FileText, label: 'Reporting', href: '/reporting' },
    { icon: Users, label: 'Users', href: '/users' },
    { icon: HelpCircle, label: 'Support', href: '/support' },
    { icon: Settings, label: 'Settings', href: '/settings' },
  ];

  const roles: Role[] = [
    {
      id: 1,
      name: 'Superadmin',
      type: 'DEFAULT',
      dateCreated: 'Jan 1, 2023',
      status: 'Active',
      users: ['https://api.dicebear.com/7.x/avataaars/svg?seed=1', 'https://api.dicebear.com/7.x/avataaars/svg?seed=2', 'https://api.dicebear.com/7.x/avataaars/svg?seed=3', 'https://api.dicebear.com/7.x/avataaars/svg?seed=4'],
      extraCount: 2
    },
    {
      id: 2,
      name: 'Merchantadmin',
      type: 'DEFAULT',
      dateCreated: 'Feb 1, 2023',
      status: 'Active',
      users: ['https://api.dicebear.com/7.x/avataaars/svg?seed=5', 'https://api.dicebear.com/7.x/avataaars/svg?seed=6', 'https://api.dicebear.com/7.x/avataaars/svg?seed=7'],
      extraCount: 1
    },
    {
      id: 3,
      name: 'supportadmin',
      type: 'DEFAULT',
      dateCreated: 'Feb 1, 2023',
      status: 'Active',
      users: ['https://api.dicebear.com/7.x/avataaars/svg?seed=8', 'https://api.dicebear.com/7.x/avataaars/svg?seed=9', 'https://api.dicebear.com/7.x/avataaars/svg?seed=10'],
      extraCount: 0
    },
    {
      id: 4,
      name: 'sales personnel',
      type: 'CUSTOM',
      dateCreated: 'Mar 1, 2023',
      status: 'Active',
      users: ['https://api.dicebear.com/7.x/avataaars/svg?seed=11', 'https://api.dicebear.com/7.x/avataaars/svg?seed=12'],
      extraCount: 0
    },
    {
      id: 5,
      name: 'Deputy sales personnel',
      type: 'CUSTOM',
      dateCreated: 'Apr 1, 2023',
      status: 'Inactive',
      users: ['https://api.dicebear.com/7.x/avataaars/svg?seed=13', 'https://api.dicebear.com/7.x/avataaars/svg?seed=14', 'https://api.dicebear.com/7.x/avataaars/svg?seed=15'],
      extraCount: 0
    }
  ];

  const activeRoles: ActiveRole[] = [
    { name: 'Superadmin', lastActive: '08/2023', isDefault: true },
    { name: 'Developeradmin', lastActive: '01/2023', isDefault: true },
    { name: 'Supportadmin', lastActive: '10/2022', isDefault: true }
  ];

  return (
      <div className="flex h-screen bg-gray-50">
        {/* Mobile Menu Button */}
        <Button
            variant="outline"
            size="icon"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden fixed top-4 left-4 z-50"
        >
          {isSidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>

        {/* Sidebar */}
        <aside className={`
        fixed lg:static inset-y-0 left-0 z-40
        w-64 bg-white border-r border-gray-200
        transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
          <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-2 p-6">
              {/*<div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">*/}
              {/*  <div className="w-4 h-4 bg-white rounded-sm"></div>*/}
              {/*</div>*/}
              <img
                  src={"/img/Logomark.png"}
                  alt="Logo"
                  className="w-8 h-8"
              />
              <span className="font-semibold text-gray-900">Untitled UI</span>
            </div>

            {/* Search */}
            <div className="px-4 mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                    type="text"
                    placeholder="Olivia Rhye"
                    className="pl-10"
                />
              </div>
            </div>

            {/* Navigation */}
            <ScrollArea className="flex-1 px-3">
              <nav className="space-y-1">
                {navItems.map((item, index) => (
                    <Button
                        key={index}
                        variant={item.label === 'Settings' ? 'secondary' : 'ghost'}
                        className="w-full justify-start"
                        asChild
                    >
                      <a href={item.href}>
                        <item.icon className="mr-3 h-5 w-5" />
                        <span className="flex-1 text-left">{item.label}</span>
                        {item.badge && (
                            <Badge variant="secondary" className="ml-auto">
                              {item.badge}
                            </Badge>
                        )}
                      </a>
                    </Button>
                ))}
              </nav>
            </ScrollArea>

            {/* New Features Banner */}
            <Card className="m-3 bg-[#F9FAFB] rounded-[8px]">
              <CardHeader className="p-4">
                <CardTitle className="text-sm text-[#101828] font-medium">New features available!</CardTitle>
                <CardDescription className="text-xs text-[#667085]">
                  Check out the new dashboard view. Pages now load faster.
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <img
                    src={"/img/featureImg.png"}
                    alt="Feature preview"
                    className="w-full rounded-[6px] mb-3"
                />
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="text-xs h-7">
                    Dismiss
                  </Button>
                  <Button variant="link" size="sm" className="text-xs h-7 text-[#6941C6]">
                    What's new?
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* User Profile */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia" />
                  <AvatarFallback>OR</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">Olivia Rhye</p>
                  <p className="text-xs text-gray-500 truncate">olivia@untitledui.com</p>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {isSidebarOpen && (
            <div
                className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
                onClick={() => setIsSidebarOpen(false)}
            />
        )}

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-6 lg:p-8">
            {/* Header */}
            <div className="mb-6">
              <h1 className="text-[24px] md:text-[30px] font-semibold text-gray-900 mb-1">Settings</h1>
              <p className="text-sm text-gray-600">Manage your team and preferences here.</p>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="roles" className="space-y-6">
              <TabsList className="w-full justify-start overflow-x-auto flex-nowrap">
                <TabsTrigger value="my-details">My details</TabsTrigger>
                <TabsTrigger value="profile">Profile</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
                <TabsTrigger value="team">Team</TabsTrigger>
                <TabsTrigger value="plan">Plan</TabsTrigger>
                <TabsTrigger value="roles">Roles</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="integrations">Integrations</TabsTrigger>
                <TabsTrigger value="api">API</TabsTrigger>
              </TabsList>

              <TabsContent value="roles" className="space-y-8">
                {/* User Roles Section */}
                <section>
                  <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">User Roles</h2>
                    <p className="text-sm text-gray-600">Update your roles details and information.</p>
                  </div>

                  {/* Connected Email */}
                  <Card className="mb-6">
                    <CardHeader>
                      <CardTitle className="text-sm">Connected email</CardTitle>
                      <CardDescription className="text-sm">Select role account</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg">
                        <Mail className="h-5 w-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">My account email</p>
                          <p className="text-sm text-purple-600">olivia@untitledui.com</p>
                        </div>
                      </div>

                      <Button variant="link" className="h-auto p-0 text-purple-600">
                        <Plus className="h-4 w-4 mr-2" />
                        An alternative email
                      </Button>

                      <div className="flex items-center gap-3 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                        <Mail className="h-5 w-5 text-gray-400" />
                        <span className="text-sm text-gray-700">billing@untitledui.com</span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Active Role */}
                  <Card className="mb-8">
                    <CardHeader>
                      <CardTitle className="text-sm">Active Role</CardTitle>
                      <CardDescription className="text-sm">
                        Select active role available to the user.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {activeRoles.map((role, index) => (
                          <div
                              key={index}
                              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <User className="h-5 w-5 text-gray-400" />
                              <div>
                                <p className="text-sm font-medium text-gray-900">{role.name}</p>
                                <p className="text-xs text-gray-500">Last active {role.lastActive}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              {index === 0 && (
                                  <span className="w-2 h-2 bg-purple-600 rounded-full"></span>
                              )}
                              {role.isDefault && (
                                  <Button variant="link" size="sm" className="text-xs text-purple-600 h-auto p-0">
                                    Set as default
                                  </Button>
                              )}
                              <Button variant="link" size="sm" className="text-xs text-gray-600 h-auto p-0">
                                Edit
                              </Button>
                            </div>
                          </div>
                      ))}

                      <Button variant="link" className="mt-4 h-auto p-0 text-purple-600">
                        <Plus className="h-4 w-4 mr-2" />
                        Add role to user
                      </Button>
                    </CardContent>
                  </Card>
                </section>

                {/* User Roles Table */}
                <section>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-gray-900">User Roles</h2>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      <span className="hidden sm:inline">Download all</span>
                    </Button>
                  </div>

                  {/* Mobile View */}
                  <div className="lg:hidden space-y-3">
                    {roles.map((role) => (
                        <Card key={role.id}>
                          <CardHeader>
                            <div className="flex items-start justify-between">
                              <div>
                                <CardTitle className="text-base">{role.name}</CardTitle>
                                <Badge
                                    variant={role.type === 'DEFAULT' ? 'secondary' : 'default'}
                                    className="mt-1"
                                >
                                  {role.type}
                                </Badge>
                              </div>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <ChevronDown className="h-4 w-4" />
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-center justify-between text-sm mb-3">
                              <span className="text-gray-600">{role.dateCreated}</span>
                              <Badge
                                  variant={role.status === 'Active' ? 'default' : 'secondary'}
                                  className={role.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-orange-100 text-orange-700 hover:bg-orange-100'}
                              >
                                {role.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2">
                              <div className="flex -space-x-2">
                                {role.users.slice(0, 3).map((user, i) => (
                                    <Avatar key={i} className="h-8 w-8 border-2 border-white">
                                      <AvatarImage src={user} />
                                      <AvatarFallback>U{i + 1}</AvatarFallback>
                                    </Avatar>
                                ))}
                              </div>
                              {role.extraCount > 0 && (
                                  <span className="text-sm text-gray-600">+{role.extraCount}</span>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                    ))}
                  </div>

                  {/* Desktop Table View */}
                  <Card className="hidden lg:block">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>
                            <Button variant="ghost" size="sm" className="h-auto p-0 hover:bg-transparent">
                              Name
                              <ChevronDown className="ml-2 h-4 w-4" />
                            </Button>
                          </TableHead>
                          <TableHead>Type</TableHead>
                          <TableHead>Date created</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Role users</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {roles.map((role) => (
                            <TableRow key={role.id}>
                              <TableCell className="font-medium">{role.name}</TableCell>
                              <TableCell>
                                <Badge variant={role.type === 'DEFAULT' ? 'secondary' : 'default'}>
                                  {role.type}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-gray-600">{role.dateCreated}</TableCell>
                              <TableCell>
                                <Badge
                                    variant={role.status === 'Active' ? 'default' : 'secondary'}
                                    className={`${role.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-orange-100 text-orange-700 hover:bg-orange-100'}`}
                                >
                                  <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${role.status === 'Active' ? 'bg-green-600' : 'bg-orange-600'}`}></span>
                                  {role.status}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <div className="flex -space-x-2">
                                    {role.users.map((user, i) => (
                                        <Avatar key={i} className="h-8 w-8 border-2 border-white">
                                          <AvatarImage src={user} />
                                          <AvatarFallback>U{i + 1}</AvatarFallback>
                                        </Avatar>
                                    ))}
                                  </div>
                                  {role.extraCount > 0 && (
                                      <span className="text-sm text-gray-600">+{role.extraCount}</span>
                                  )}
                                </div>
                              </TableCell>
                              <TableCell className="text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <ChevronDown className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </Card>
                </section>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
  );
};

export default SettingsRolesPage;