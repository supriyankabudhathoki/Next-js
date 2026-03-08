import React from "react";
import Image from "next/image";
import ok from "../images/ok.png";
import Link from "next/link";

export default function CoursePage() {
  return (
    <>
<main>
  <h1>Course Page</h1>
</main>

  <main>
<ul>
  <li>
    <Link href={`/course/course-details/course-1`}>Course 1</Link>
  </li>
  <li>
    <Link href={`/course/course-details/course-2`}>Course 2</Link>
    </li>
  <li>
    <Link href={`/course/course-details/course-3`}>Course 3</Link>
    </li>
  <li>
    <Link href={`/course/course-details/course-4`}>Course 4</Link>
    </li>
</ul>
 {/*  <div style={{
    width:300,
    height:300,
    position:"relative"
}}>
    <Image alt='career School Image' fill src={Image.src}/>

</div> */}
</main>
</>
  );
}