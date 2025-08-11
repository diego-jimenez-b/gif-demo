import { Badge, Button, TextField } from "@radix-ui/themes";
import s from "./MainHeader.module.scss";
import { Search, Sparkles, TrendingUp } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getTrendingSearches } from "@/service";

interface IProps {
  search: string;
  setSearch: (value: string) => void;
}

const MainHeader = ({ search, setSearch }: IProps) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["trending-searches"],
    queryFn: getTrendingSearches,
    refetchOnWindowFocus: false,
    staleTime: Infinity,
    retry: false,
  });

  return (
    <div className={s.container}>
      <h1 className={s.title}>GifTrending</h1>

      <div className={s.titleDescription}>
        <p>Descubre los GIFs más populares del momento</p>
        <span>
          <TrendingUp size={13} /> Más de 10000 GIFs trending
        </span>
      </div>

      <div className={s.searchContainer}>
        <div className={s.searchBackground} />

        <TextField.Root
          placeholder="Busca el GIF perfecto..."
          radius="full"
          size="3"
          style={{ position: "relative" }}
          value={search}
          onChange={(e) => {
            const value = e.target.value;
            setSearch(value);
          }}
        >
          <TextField.Slot side="left">
            <Search size={18} />
          </TextField.Slot>
          <TextField.Slot side="right">
            <Sparkles size={18} />
          </TextField.Slot>
        </TextField.Root>
      </div>

      {!error && (
        <div className={s.suggestions}>
          Prueba:{" "}
          {(data?.slice(0, 5) || Array.from({ length: 5 }, () => "...")).map(
            (value: any) => (
              <Badge
                asChild
                color={isLoading ? "gray" : "purple"}
                radius="full"
              >
                <Button
                  size={"1"}
                  disabled={isLoading}
                  onClick={() => {
                    setSearch(value);
                  }}
                >
                  {value}
                </Button>
              </Badge>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default MainHeader;
