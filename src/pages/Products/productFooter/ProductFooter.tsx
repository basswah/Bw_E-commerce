import { useState } from "react";
import "./ProductFooter.css";
import { MdNavigateBefore, MdNavigateNext } from "react-icons/md";
import Pagination from "./Pagination/Pagination";
import { TbPlayerTrackNext, TbPlayerTrackPrev } from "react-icons/tb";
import { HiDotsHorizontal } from "react-icons/hi";

const ProductFooter = () => {
  const [pages, setPages] = useState<number>(1);

  const pageHandler = (value: number) => {
    setPages(value);
  };

  const prevPages = (prevnum: number) => {
    const numbers: number[] = [];
    while (prevnum > 1) {
      prevnum--;
      numbers.push(prevnum);
    }
    return numbers;
  };
  const nextPages = (nextNum: number) => {
    const numbers1: number[] = [];
    while (nextNum < 100) {
      nextNum++;
      numbers1.push(nextNum);
    }
    return numbers1;
  };

  const prevpage = prevPages(pages);
  const nextPage = nextPages(pages);

  return (
    <div className="pro-footer">
      <div className="pro-footer-box">
        <div className="pages-numbers">
          <MdNavigateBefore
            onClick={() => pages > 1 && pageHandler(pages - 1)}
            className={pages == 1 ? "prev-page-disable" : ""}
          />
          <div>
            {pages < 5 ? (
              prevpage.reverse().map((num, index) => (
                <div
                  key={index}
                  className="pages"
                  onClick={() => pageHandler(num)}
                >
                  {num}
                </div>
              ))
            ) : (
              <div>
                <div className="pages" onClick={() => pageHandler(1)}>
                  1
                </div>
                <div className="jump-5-pages">
                  <HiDotsHorizontal className="jump-5-pages-dots" />
                  <TbPlayerTrackPrev
                    className="jump-5-pages-arrow"
                    onClick={() => pageHandler(pages - 5)}
                  />
                </div>
                <div className="pages" onClick={() => pageHandler(pages - 1)}>
                  {pages - 1}
                </div>
              </div>
            )}
            <div className="selected pages" onClick={() => pageHandler(pages)}>
              {pages}
            </div>
            {pages > 96 ? (
              nextPage.map((num, index) => (
                <div
                  key={index}
                  className="pages"
                  onClick={() => pageHandler(num)}
                >
                  {num}
                </div>
              ))
            ) : (
              <div>
                <div className="pages" onClick={() => pageHandler(pages + 1)}>
                  {pages + 1}
                </div>
                <div className="jump-5-pages">
                  <HiDotsHorizontal className="jump-5-pages-dots" />
                  <TbPlayerTrackNext
                    className="jump-5-pages-arrow"
                    onClick={() => pageHandler(pages + 5)}
                  />
                </div>
                <div className="pages" onClick={() => pageHandler(100)}>
                  100
                </div>
              </div>
            )}
          </div>
          <MdNavigateNext
            className={pages == 100 ? "next-page-disable" : ""}
            onClick={() => pages < 100 && pageHandler(pages + 1)}
          />
        </div>
        <div>
          <Pagination />
        </div>
      </div>
    </div>
  );
};

export default ProductFooter;
