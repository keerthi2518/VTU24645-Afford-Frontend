import React from "react";
import { Pagination } from "@mui/material";

function PageControl({
  page,
  setPage,
}) {
  return (
    <Pagination
      count={10}
      page={page}
      onChange={(event, value) =>
        setPage(value)
      }
    />
  );
}

export default PageControl;