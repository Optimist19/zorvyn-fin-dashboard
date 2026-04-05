"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Moon, Sun, LogOut, UserCog } from "lucide-react";
import { Button } from "./ui/button";
import { ModeToggle } from "./mode-toggle";
import { useState } from "react";
import { UserRole } from "@/types";
import { set } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { changeRole } from "@/globalStore/transactionSlice";
import Image from "next/image";

function Nav() {
  const { role } = useAppSelector((state) => state.transaction);
  const dispatch = useAppDispatch();

  function changeRoleFtn(roleParam: UserRole) {
    dispatch(changeRole(roleParam));
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-14 items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Image
            src="/zorvynfulllogolight.svg"
            alt="Logo"
            width={32}
            height={32}
            className="rounded-full"
          />
          <div className="text-xl font-bold text-gray-500">
            Finance Dashboard
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <ModeToggle />

          {/* Role Dropdown */}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="cursor-pointer">
                {role === "admin" ? "Admin" : "Viewer"}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>Switch to Admin</DropdownMenuLabel>
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() => changeRoleFtn("admin")}>
                  Admin
                </DropdownMenuItem>
                <DropdownMenuItem
                  className="cursor-pointer"
                  onClick={() => changeRoleFtn("viewer")}>
                  Viewer
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}

export default Nav;
