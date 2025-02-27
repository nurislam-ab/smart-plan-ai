import { useEffect, useState } from "react";
import { Progress } from "@heroui/progress";
import { Skeleton } from "@heroui/skeleton";
import { Card, CardHeader, CardBody, CardFooter } from "@heroui/card";
import { Button } from "@heroui/button";
import DefaultLayout from "@/layouts/default";

interface Bundle {
  id: number;
  name: string;
  hotel: string;
  venue: string;
  catering: string;
  music: string;
  transportation: string[];
  price: string;
}

const ResultsPage: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [bundles, setBundles] = useState<Bundle[]>([]);
  const [bufferedBundles, setBufferedBundles] = useState<Bundle[]>([]);
  const [loadingBundles, setLoadingBundles] = useState<number[]>([]); // Track loading states for individual bundles

  useEffect(() => {
    // Simulate progress bar
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 300);

    // After progress completes, start streaming content
    setTimeout(() => {
      fetchBundles();
    }, 3000);
  }, []);

  const fetchBundles = async () => {
    const simulatedBundles: Bundle[] = [
      {
        id: 1,
        name: "Elegant Corporate Event 1",
        hotel: "Sofitel Hotel",
        venue: "City Conference Center",
        catering: "Buffet Service",
        music: "Classical Orchestra",
        transportation: ["Executive Cars", "Shuttle Bus"],
        price: "$10,500"
      },
      {
        id: 2,
        name: "Elegant Corporate Event 2",
        hotel: "Hotell Inn",
        venue: "City Conference Center",
        catering: "Buffet Service",
        music: "Classical Orchestra",
        transportation: ["Executive Cars", "Shuttle Bus"],
        price: "$10,500"
      },
      {
        id: 3,
        name: "Elegant Corporate Event 2",
        hotel: "Nature Resort",
        venue: "Lakeside Pavilion",
        catering: "BBQ & Grill",
        music: "Live Acoustic Band",
        transportation: ["Boat Transport", "Minivan"],
        price: "$8,900"
      }
    ];

    // Buffer the results first
    setBufferedBundles(simulatedBundles);

    // Start streaming bundles one by one
    simulatedBundles.forEach((bundle, index) => {
      setTimeout(() => {
        setLoadingBundles((prev) => [...prev, bundle.id]); // Show skeleton for this bundle
        setTimeout(() => {
          setBundles((prev) => [...prev, bundle]); // Add bundle to UI after delay
          setLoadingBundles((prev) => prev.filter((id) => id !== bundle.id)); // Remove skeleton effect
        }, 2000);
      }, index * 1500); // Each bundle appears after 1.5s
    });

    setTimeout(() => setLoading(false), simulatedBundles.length * 1500);
  };

  return (
    <DefaultLayout>
      <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
        <div className="flex flex-col items-center p-6">
          <h2 className="text-2xl font-semibold mb-4">Processing...</h2>

          {/* ✅ Show Progress Bar */}
          <Progress value={progress} size="lg" className="w-full max-w-md mb-6" />

          {loading && bundles.length === 0 ? (
            <>
              {/* ✅ Show Skeleton Loaders Initially */}
              <div className="w-full max-w-md space-y-4">
                <Skeleton className="h-24 w-full rounded-lg" />
                <Skeleton className="h-24 w-full rounded-lg" />
                <Skeleton className="h-24 w-full rounded-lg" />
              </div>
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {/* ✅ Stream API Results with Skeleton Effects */}
              {bufferedBundles.map((bundle) => (
                <Card key={bundle.id} className="w-[250px] p-4 shadow-md border">
                  <Skeleton isLoaded={!loadingBundles.includes(bundle.id)} className="rounded-lg">
                    <CardHeader>
                      <h3 className="text-lg font-bold">{bundle.name}</h3>
                    </CardHeader>
                  </Skeleton>

                  <CardBody>
                    <Skeleton isLoaded={!loadingBundles.includes(bundle.id)} className="rounded-lg">
                      <p><strong>Hotel:</strong> {bundle.hotel}</p>
                    </Skeleton>
                    <Skeleton isLoaded={!loadingBundles.includes(bundle.id)} className="rounded-lg">
                      <p><strong>Venue:</strong> {bundle.venue}</p>
                    </Skeleton>
                    <Skeleton isLoaded={!loadingBundles.includes(bundle.id)} className="rounded-lg">
                      <p><strong>Catering:</strong> {bundle.catering}</p>
                    </Skeleton>
                    <Skeleton isLoaded={!loadingBundles.includes(bundle.id)} className="rounded-lg">
                      <p><strong>Music:</strong> {bundle.music}</p>
                    </Skeleton>
                    <Skeleton isLoaded={!loadingBundles.includes(bundle.id)} className="rounded-lg">
                      <p><strong>Transportation:</strong> {bundle.transportation.join(", ")}</p>
                    </Skeleton>
                    <Skeleton isLoaded={!loadingBundles.includes(bundle.id)} className="rounded-lg">
                      <p className="text-lg font-semibold mt-2">{bundle.price}</p>
                    </Skeleton>
                  </CardBody>

                  <CardFooter>
                    <Button color="primary" isDisabled={loadingBundles.includes(bundle.id)}>Select Package</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </DefaultLayout>
  );
};

export default ResultsPage;
