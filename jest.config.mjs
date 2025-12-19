export default {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["./src/test"],
  transform: {
    "\\.[jt]sx?$": "ts-jest",
  },
  moduleFileExtensions: ["ts", "js", "json", "node"],
};
