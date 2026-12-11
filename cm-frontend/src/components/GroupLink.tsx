import type { ReactNode } from "react";
import { useAuth } from "../auth/AuthContext";
import { NavLink } from "react-router-dom";

interface GroupLinkProps {
    to: string;
    group: string;
    children: ReactNode;
}

export function GroupLink ({ to, group, children }: GroupLinkProps) {

    const { hasGroup } = useAuth();

    if (!hasGroup(group)) {
        return (
            <span className="nav-link nav-link-disabled" aria-disabled = "true"
                title = { `Required the "${group}" group` }
            >{ children }</span>
        )
    }

    return (
        <NavLink to = { to } className = {({ isActive }) => isActive ? "nav-link nav-link-active" : "nav-link" }>{ children }</NavLink>
    );

}