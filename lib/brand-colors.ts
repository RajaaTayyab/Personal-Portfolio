import {
  siReact, siNextdotjs, siTypescript, siPython, siPandas, siNumpy, siPytorch, siScikitlearn, siTensorflow,
  siLanggraph, siFastapi, siFlask, siPydantic, siN8n, siDjango, siNodedotjs, siMysql, siMongodb, siRedis,
  siFirebase, siSupabase, siDocker, siNginx, siJenkins, siGithubactions, siGnubash, siNgrok, siModelcontextprotocol,
  type SimpleIcon,
} from "simple-icons";

// Tools shown in the moving strip: real products only, each with its own logo.
// Pinecone and OpenClaw have no published mark here, so they get a plain glyph.
export const toolIcons: Record<string, SimpleIcon | null> = {
  React: siReact, "Next.js": siNextdotjs, TypeScript: siTypescript, Python: siPython, Pandas: siPandas,
  NumPy: siNumpy, PyTorch: siPytorch, "scikit-learn": siScikitlearn, TensorFlow: siTensorflow, LangGraph: siLanggraph,
  "MCP Servers": siModelcontextprotocol, "OpenClaw Agents": null, FastAPI: siFastapi, Flask: siFlask, Pydantic: siPydantic,
  n8n: siN8n, Django: siDjango, "Node.js": siNodedotjs, MySQL: siMysql, MongoDB: siMongodb, Redis: siRedis,
  Firebase: siFirebase, Pinecone: null, Supabase: siSupabase, Docker: siDocker, Nginx: siNginx, Jenkins: siJenkins,
  "GitHub Actions": siGithubactions, Bash: siGnubash, ngrok: siNgrok,
};
