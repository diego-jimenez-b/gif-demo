import { Heading, Skeleton } from "@radix-ui/themes";
import s from "./GifsList.module.scss";
import { TrendingUp } from "lucide-react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getGifsBySearch, getTrendingGifs } from "@/service";
import GiftCard from "../GiftCard/GiftCard";
import InfiniteScroll from "react-infinite-scroll-component";
import { useMemo } from "react";

interface IProps {
  search?: string;
}

const GifsList = ({ search }: IProps) => {
  const { data, isLoading, isError, error, hasNextPage, fetchNextPage } =
    useInfiniteQuery({
      queryKey: ["gifs", search ? "search" : "trending", search],
      queryFn: ({ queryKey, pageParam }) => {
        const [, , search] = queryKey;
        return search
          ? getGifsBySearch({ q: search, offset: pageParam })
          : getTrendingGifs({ offset: pageParam });
      },
      staleTime: Infinity,
      retry: false,
      getNextPageParam: (lastPage) => {
        const nextOffset = lastPage.pagination.offset + 20;
        const hasMore = nextOffset < lastPage.pagination.total_count;
        return hasMore ? nextOffset : undefined;
      },
      initialPageParam: 0,
      refetchOnWindowFocus: false,
    });

  const allItems = useMemo(
    () => data?.pages.flatMap((page) => page.data) || [],
    [data?.pages]
  );

  return (
    <div className={s.container}>
      <Heading as="h2" className={s.title}>
        <TrendingUp size={16} />
        Trending GIFs
      </Heading>

      <p className={s.subtitle}>Los GIFs más populares del momento</p>

      <InfiniteScroll
        dataLength={allItems?.length}
        next={() => {
          console.log("fetched next!");
          fetchNextPage();
        }}
        hasMore={hasNextPage || isLoading}
        loader={null}
        endMessage={
          !error && (
            <p className={s.errorMessage}>
              <b>Yay! You have seen it all</b>
            </p>
          )
        }
      >
        <div className={s.gifsGrid}>
          {allItems.map((gif) => (
            <GiftCard gif={gif} />
          ))}

          {(isLoading || hasNextPage) &&
            Array.from({ length: 8 }, () => {
              return <Skeleton height="100%" />;
            })}
        </div>

        {isError && <p className={s.errorMessage}>{error.message}</p>}
      </InfiniteScroll>
    </div>
  );
};

export default GifsList;
