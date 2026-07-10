import { useState, useEffect } from "react";

export function usePagination( items, itemsPerPage ) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(items.length / itemsPerPage);

  // Clamp currentPage si cambia el breakpoint y la página actual ya no existe
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);


  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;
  const currentItems = items.slice(firstIndex, lastIndex);



  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage( (prev) => prev + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage( (prev) => prev - 1);
    }
  };



    const pages = []

    for (let i = 1; i <= totalPages; i++) {
      pages.push( { number: i, onClick: () => setCurrentPage(i) } );
    }


  return { currentItems, currentPage, pages , nextPage, prevPage };
}
