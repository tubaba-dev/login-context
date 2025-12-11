import React from 'react'
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'

type SearchBarProps= {
    query:string,
    onChangeQuery: (text:string) => void,
    onSearch: () => void,
    hasResult:boolean,
    onClear: () => void
}

const SearchBar = ({query, onChangeQuery, onSearch, onClear, hasResult  }: SearchBarProps) => {
  return (
    <View style={styles.container}>
            
            <View style={styles.searchWrapper}>
                <TextInput
                value={query}
                onChangeText={onChangeQuery}
                style={styles.textInput}
                placeholder={
                    "Search for topics, e.g. 'bitcoin','AI'..."
                }
                placeholderTextColor="#9ca3af"
                returnKeyType="search"
                autoCorrect={false}
                autoCapitalize="none"/>

                {
                    !hasResult && (
                        <Pressable onPress={onClear} style={({pressed}) => [styles.clearButton, pressed && {opacity: 0.8}]}>
                            <Text style={{fontSize:16, color:'black', fontWeight:'400', top:-1}}>×</Text>
                        </Pressable>
                    )
                }

            </View>
            <Pressable style={({pressed}) =>[
                styles.searchButton,
                pressed && styles.searchPressed
            ]}
                onPress={onSearch}
            >
                <Text>
                    Search
                </Text>
            </Pressable>

        </View>
  )
}

export default SearchBar

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
        gap: 8,
    },
    searchWrapper:{
        flex:1,
        position:"relative"
    },
    textInput:{
        backgroundColor: "#ddd",
        borderRadius: 999,
        paddingHorizontal: 16,
        paddingVertical: 10,
        color: "rgba(14, 7, 7, 1)",
        fontSize: 14,
        paddingRight: 40, // space for clear button
    },
    searchButton:{backgroundColor:"#aaa", padding:12, borderRadius:36},
    searchPressed: {opacity:0.8},
    clearButton:{
        position: 'absolute',
        backgroundColor:"#aaa",
        right: 10,
        top: 8,
        borderRadius:12,
        width: 24,
        height: 24,
        alignItems:'center',
        justifyContent:'center'
    }

})