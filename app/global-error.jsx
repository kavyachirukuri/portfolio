"use client";

import Error from "next/error";

export default function GlobalError({ error: _error }) {

  return (
    <html>
      <body>
        <Error />
      </body>
    </html>
  );
}
