import { cn } from "../../utils/tailwind-utility";
import { Button } from "../buttons/button";
import { HeaderAppTitle } from "./header-apptitle";

export function Header () {
    return <div>
        <ul className={cn("flex items-center gap-2")}>
            <li><a href=""><HeaderAppTitle logoPath="src/assets/logo.svg" title="Purchases"/></a></li>
            <li><Button href="">Orders</Button></li>
            <li><Button href="">Products</Button></li>
            <li><Button href="">Reporting</Button></li>
            <li><Button href="">Configuration</Button></li>
        </ul>
    </div>;
}
