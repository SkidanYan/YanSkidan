import { Header } from "../header/header";
import { heroHeight } from "./utils/heroHeight";

const header: Header = new Header();


document.addEventListener('DOMContentLoaded', () => {
  heroHeight();
});