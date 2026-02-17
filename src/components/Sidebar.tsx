'use client'
import Link from "next/link"
export default function Sidebar(){
    return(
        <ul className="menu bg-base-200 rounded-box w-56 h-full">
  <li>
    <a>Administration</a>
    <ul>
      <li><Link href={"#"}>Student</Link>
      <ul>
        <li><Link href={"#"}>Profiles</Link></li>
        <li><Link href={"#"}>Enrollment</Link></li>
      </ul>
      </li>
      <li><Link href={"#"}>Teacher</Link>
        <ul>
          <li><Link href={"#"}>Profiles</Link></li>
          <li><Link href={"#"}>Subject Assignment</Link></li>
          <li><Link href={"#"}>Class Teacher Assignment</Link></li>
        </ul>
      </li>
      <li><Link href={"#"}>Classes / Grades</Link></li>
    </ul>
    </li>
  <li>
    <a>Parent</a>
    <ul>
      <li><a>Submenu 1</a></li>
      <li><a>Submenu 2</a></li>
      <li>
        <a>Parent</a>
        <ul>
          <li><a>Submenu 1</a></li>
          <li><a>Submenu 2</a></li>
        </ul>
      </li>
    </ul>
  </li>
  <li><a>Item 3</a></li>
</ul>
    )
}