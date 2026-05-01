import { readFile, readdir } from "fs/promises";
import { NextResponse } from "next/server";

export async function generateStaticParams() {
  const files = await readdir("./data", { withFileTypes: true });
  const JSONFilesNames = files
    .filter((entry) => entry.name.includes(".json"))
    .map((entry) => entry.name.replace(".json", ""));
  const otherFolders = files.filter(
    (entry) => !entry.name.includes(".json") && entry.name !== "common"
  );
  const jsonFolderPromises = [];
  otherFolders.forEach((entry) =>
    jsonFolderPromises.push(
      readdir(entry.path + "/" + entry.name, {
        withFileTypes: true,
      })
    )
  );
  const result = await Promise.all(jsonFolderPromises);
  const otherJSONFilesNames = result
    .map((res) =>
      res.map(({ path, name }) => {
        const updatedName = name.replace(".json", "");
        return path
          ? path.replace("./data/", "") + "," + updatedName
          : updatedName;
      })
    )
    .flat();

  return [...JSONFilesNames, ...otherJSONFilesNames].map((name) => ({
    slug: name,
  }));
}

export async function GET(_, { params: { slug } }) {
  const content = await readFile(
    `data/${slug.replaceAll(",", "/")}.json`,
    "utf8"
  );
  return NextResponse.json(content);
}
