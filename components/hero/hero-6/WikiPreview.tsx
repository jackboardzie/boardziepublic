import { useEffect, useState } from 'react';

const WikiPreview = ({ lat, lng }) => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!lat || !lng) return;

    const fetchWikiData = async () => {
      setLoading(true);
      try {
        // Step 1: Find nearest page
        const geoRes = await fetch(
          `https://en.wikipedia.org/w/api.php?origin=*&action=query&list=geosearch&gscoord=${lat}%7C${lng}&gsradius=10000&gslimit=1&format=json`
        );
        const geoData = await geoRes.json();
        const page = geoData?.query?.geosearch?.[0];

        if (!page) {
          setSummary({ error: 'No nearby Wikipedia page found.' });
          return;
        }

        // Step 2: Fetch summary
        const summaryRes = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(page.title)}`
        );
        const summaryData = await summaryRes.json();

        // Step 3: Extract only geographically relevant sentences
        const geographicSummary = filterGeographicContent(summaryData.extract);

        setSummary({
          ...summaryData,
          extract: geographicSummary || 'No clear geographic information available.',
        });
      } catch (error) {
        console.error(error);
        setSummary({ error: 'Failed to load Wikipedia data.' });
      } finally {
        setLoading(false);
      }
    };

    fetchWikiData();
  }, [lat, lng]);

  // Function to filter only geography-relevant sentences
  const filterGeographicContent = (text) => {
    if (!text) return '';
    const geoKeywords = [
      'is a city',
      'is a town',
      'located in',
      'situated in',
      'is a village',
      'region',
      'municipality',
      'province',
      'district',
      'capital of',
      'geographic',
      'country',
      'state',
      'territory',
    ];
    const sentences = text.split('. ');
    const geoSentences = sentences.filter(sentence =>
      geoKeywords.some(keyword => sentence.toLowerCase().includes(keyword))
    );
    return geoSentences.join('. ') + (geoSentences.length ? '.' : '');
  };

  if (loading) return <div className="text-sm text-gray-500">Loading Wikipedia info...</div>;
  if (!summary) return null;
  if (summary.error) return <div className="text-sm text-red-500">{summary.error}</div>;

  return (
    <div className="border border-gray-300 rounded-md p-4 mt-4 w-full">
      <h2 className="text-lg font-semibold mb-2">{summary.title}</h2>
      <p className="text-sm text-gray-700 mb-2">{summary.extract}</p>
    </div>
  );
};

export default WikiPreview;


// import { useEffect, useState } from 'react';

// const WikiPreview = ({ lat, lng }) => {
//   const [summary, setSummary] = useState(null);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (!lat || !lng) return;

//     const fetchWikiData = async () => {
//       setLoading(true);
//       try {
//         // Step 1: Find nearest page
//         const geoRes = await fetch(
//           `https://en.wikipedia.org/w/api.php?origin=*&action=query&list=geosearch&gscoord=${lat}%7C${lng}&gsradius=10000&gslimit=1&format=json`
//         );
//         const geoData = await geoRes.json();
//         const page = geoData?.query?.geosearch?.[0];

//         if (!page) {
//           setSummary({ error: 'No nearby Wikipedia page found.' });
//           return;
//         }

//         // Step 2: Fetch summary of that page
//         const summaryRes = await fetch(
//           `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(page.title)}`
//         );
//         const summaryData = await summaryRes.json();

//         setSummary(summaryData);
//       } catch (error) {
//         console.error(error);
//         setSummary({ error: 'Failed to load Wikipedia data.' });
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchWikiData();
//   }, [lat, lng]);

//   if (loading) return <div className="text-sm text-gray-500">Loading Wikipedia info...</div>;
//   if (!summary) return null;
//   if (summary.error) return <div className="text-sm text-red-500">{summary.error}</div>;

//   return (
//     <div className="border border-gray-300 rounded-md p-4 mt-4 w-full">
//       <h2 className="text-lg font-semibold mb-2">{summary.title}</h2>
//       <p className="text-sm text-gray-700 mb-2">{summary.extract}</p>
//       {/* <a
//         href={summary.content_urls?.desktop?.page}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="text-blue-600 underline text-sm"
//       >
//         Read more on Wikipedia
//       </a> */}
//     </div>
//   );
// };

// export default WikiPreview;
