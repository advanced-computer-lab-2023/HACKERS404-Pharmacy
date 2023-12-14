import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Table, TableHead, TableBody, TableRow, TableCell, TextField, Button, FormControl, InputLabel, MenuItem, Select, Grid, IconButton, Divider, InputBase, Paper, Container } from '@mui/material';
import { useParams, Link as RouterLink, useSearchParams } from 'react-router-dom';
import { Send } from '@mui/icons-material';
import { firestore } from './Firebase';
import {addDoc, collection, getDocs, doc, getDoc, updateDoc} from 'firebase/firestore';

function ChatRoom({patientView, pharmacistView}){
    return (
        <div>
            <h1>Chat Room</h1>
        </div>
    );
};

export default ChatRoom;