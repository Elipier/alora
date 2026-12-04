import { supabase } from "../../../services/supabase/supabase";
import fetchSentences from "./fetchSentences";
import { it, expect } from "@jest/globals";

jest.mock("../../../services/supabase/supabase", () => ({
  supabase: { rpc: jest.fn() },
}));

const rpcMock = jest.mocked(supabase.rpc);

rpcMock.mockResolvedValue({
  data: [],
  error: null,
  count: null,
  status: 200,
  statusText: "OK",
  success: true,
});

it("should return empty array", async () => {
  // Arrange
  const params = {
    limit: 20,
    sourceLocaleId: 2,
    targetLocaleId: 3,
  };

  // Act
  const result = await fetchSentences(params);

  // Assert
  expect(result).toEqual({ ok: true, data: [] });

  expect(rpcMock).toHaveBeenCalledWith("get_review_session", {
    p_limit: 20,
    p_pack_id: undefined,
    p_source_locale_id: 2,
    p_target_locale_id: 3,
  });
});

it("should return a permission error", async () => {
  // Arrange
  const params = {
    limit: 20,
    sourceLocaleId: 2,
    targetLocaleId: 3,
  };

  // Act
  rpcMock.mockResolvedValueOnce({
    data: null,
    error: {
      code: "42501",
      message: "blabla",
      details: "blabla",
      hint: "blabla",
    },
    count: null,
    status: 403,
    statusText: "Forbidden",
    success: false,
  });
  const result = await fetchSentences(params);

  // Assert
  expect(result).toMatchObject({
    ok: false,
    error: {
      code: "permission",
      kind: "blocking",
      message: "Vous n'êtes pas autorisé à récupérer ces phrases.",
    },
  });
});

it("should return a network error", async () => {
  // Arrange
  const params = {
    limit: 20,
    sourceLocaleId: 2,
    targetLocaleId: 3,
  };

  // Act
  rpcMock.mockResolvedValueOnce({
    data: null,
    error: {
      code: "57014",
      message: "blabla",
      details: "blabla",
      hint: "blabla",
    },
    count: null,
    status: 408,
    statusText: "Timeout",
    success: false,
  });
  const result = await fetchSentences(params);

  // Assert
  expect(result).toMatchObject({
    ok: false,
    error: {
      code: "network",
      kind: "recoverable",
      message: "La récupération des phrases a expiré.",
    },
  });
});

it("should return a recoverable error when rpc rejects", async () => {
  // Arrange
  const params = {
    limit: 20,
    sourceLocaleId: 2,
    targetLocaleId: 3,
  };

  // Act
  rpcMock.mockRejectedValueOnce({
    data: null,
    error: null,
    count: null,
    status: 404,
    statusText: "Not Found",
    success: false,
  });
  const result = await fetchSentences(params);

  // Assert
  expect(result).toMatchObject({
    ok: false,
    error: {
      code: "network",
      kind: "recoverable",
      message: "Impossible de contacter le serveur,",
    },
  });
});
