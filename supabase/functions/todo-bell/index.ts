// "todo-bell" Edge Function: the bell of Doc's to-do list (HTML/todo/) - Doc taps 🔔, the guest's phone (the DocDo app,
// docshell-app flavour docdo) shows a notification, a tap on it opens DocDo at that item. The handler is bell.ts, the
// Firebase part fcm.ts; tables and functions: supabase/migrations/20261230_todo_bell.sql.
//
// Secrets (Supabase -> Edge Functions -> Secrets; SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY are there by themselves):
//   FCM_SERVICE_ACCOUNT   the service account JSON of the Firebase project (Project settings -> Service accounts ->
//                         "Generate new private key"), the whole file as the value - never into the repo
//
// Deploy (once, and after changes):
//   supabase functions deploy todo-bell --no-verify-jwt --project-ref fyfhxzyymmurlaenmzse
// (--no-verify-jwt: the login token is checked here, by PostgREST, as in todo-mail.)
import { handle } from './bell.ts';

Deno.serve((req) => handle(req, (name) => Deno.env.get(name)));
