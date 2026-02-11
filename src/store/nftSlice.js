import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { generateRandomBid, generateRandomEndDate, getRandomImage, FALLBACK_NFT_NAMES } from '../utils/helpers';

const API_URL = '/api/coingecko/api/v3/nfts/list';
const CACHE_KEY = 'nft_api_cache';
const CACHE_TTL = 5 * 60 * 1000;

function buildNfts(nameList) {
  return nameList.map((item) => ({
    id: item.id,
    name: item.name,
    image: getRandomImage(),
    currentBid: generateRandomBid(),
    endDate: generateRandomEndDate(),
  }));
}

function generateFallbackNfts() {
  return FALLBACK_NFT_NAMES.map((name, i) => ({
    id: `fallback-${i}`,
    name,
    image: getRandomImage(),
    currentBid: generateRandomBid(),
    endDate: generateRandomEndDate(),
  }));
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeCache(names) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ names, ts: Date.now() }));
  } catch {}
}

export const fetchNfts = createAsyncThunk('nft/fetchNfts', async () => {
  const cache = readCache();

  if (cache && (Date.now() - cache.ts < CACHE_TTL)) {
    return buildNfts(cache.names);
  }

  try {
    const response = await axios.get(API_URL, { timeout: 8000 });
    const names = response.data.slice(0, 12).map((item) => ({
      id: item.id,
      name: item.name,
    }));
    writeCache(names);
    return buildNfts(names);
  } catch {
    if (cache) {
      return buildNfts(cache.names);
    }
    return generateFallbackNfts();
  }
});

const nftSlice = createSlice({
  name: 'nft',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNfts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNfts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchNfts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message ?? 'Unknown error';
      });
  },
});

export default nftSlice.reducer;
